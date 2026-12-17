import { defineBackend } from '@aws-amplify/backend';
import { Duration, DockerImage } from 'aws-cdk-lib';
import { Code, Function, FunctionUrlAuthType, Runtime } from 'aws-cdk-lib/aws-lambda';
import { StringParameter } from 'aws-cdk-lib/aws-ssm';
import { execFileSync } from 'node:child_process';
import { copyFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const backend = defineBackend({});
const stack = backend.createStack('HorrorApi');
const backendDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../backend');
const parameterName = '/horrorgen/gemini-api-key';
const apiKey = StringParameter.fromSecureStringParameterAttributes(stack, 'GeminiKey', {
  parameterName,
});

const api = new Function(stack, 'HorrorApiFunction', {
  runtime: Runtime.PYTHON_3_12,
  handler: 'lambda_handler.handler',
  memorySize: 1024,
  timeout: Duration.seconds(120),
  reservedConcurrentExecutions: 3,
  environment: { GEMINI_API_KEY_PARAMETER: parameterName },
  code: Code.fromAsset(backendDir, {
    exclude: ['venv', '.env', '__pycache__', '.pytest_cache', '*.pyc'],
    bundling: {
      image: DockerImage.fromRegistry('public.ecr.aws/sam/build-python3.12'),
      local: {
        tryBundle(outputDir: string) {
          execFileSync('python3', [
            '-m', 'pip', 'install', '-r', join(backendDir, 'requirements.txt'),
            '-t', outputDir, '--platform', 'manylinux2014_x86_64',
            '--implementation', 'cp', '--python-version', '3.12',
            '--only-binary=:all:',
          ], { stdio: 'inherit' });
          for (const file of ['main.py', 'chains.py', 'lambda_handler.py']) {
            copyFileSync(join(backendDir, file), join(outputDir, file));
          }
          return true;
        },
      },
    },
  }),
});

apiKey.grantRead(api);
const url = api.addFunctionUrl({ authType: FunctionUrlAuthType.NONE });
backend.addOutput({ custom: { apiUrl: url.url } });
