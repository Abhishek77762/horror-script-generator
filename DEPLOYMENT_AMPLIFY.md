# Deploy to AWS Amplify

This project uses Amplify Gen 2 to deploy the React frontend and a Python Lambda function with a public function URL. The Lambda function calls Gemini. Both frontend and backend are deployed by the same Git-connected Amplify app.

## Prerequisites

- An AWS account with permission to create Amplify, CloudFormation, Lambda, IAM, S3, and Systems Manager resources.
- A Gemini API key and a GitHub repository containing this project.
- Node.js 20.19+ or 22.12+ and Python 3 with pip in the Amplify build image. The build installs Linux Python wheels without Docker.

## 1. Create the backend secret

In the AWS console, choose the AWS Region where you will deploy Amplify. Open **Systems Manager > Parameter Store**, and create a parameter with:

- Name: `/horrorgen/gemini-api-key`
- Type: `SecureString`
- KMS key: the default AWS managed key for Parameter Store
- Value: your Gemini API key

The parameter must exist in the same AWS account and Region as the Amplify app. Keep its value out of Git and frontend environment variables. The Lambda role is granted permission to read only this parameter. If you replace the value, Lambda instances may cache the old key until they restart; redeploy the backend after a rotation.

## 2. Connect the repository

1. Push the project, including `amplify.yml` and `frontend/amplify`, to GitHub.
2. In the AWS Amplify console, create a **Gen 2 full-stack** app connected to that repository and your chosen branch.
3. Choose the monorepo option and enter `frontend` as the application root. If needed, set `AMPLIFY_MONOREPO_APP_ROOT` to `frontend`.
4. Create or select an Amplify service role with permissions to deploy the backend. Review the role and AWS charges before deployment.
5. Use the repository's `amplify.yml` and deploy. The backend phase deploys the Lambda, writes `amplify_outputs.json`, and the frontend build reads the function URL from it. You do not need to manually set `VITE_API_URL`.
6. Open the Amplify URL and test topic, script and clip generation. Look at Amplify build logs and the Lambda CloudWatch logs if a step fails.

Every connected branch deploys its own backend and uses the same Parameter Store key in the app's Region. Local development still uses `VITE_API_URL` or `http://localhost:8000`.

## Access and costs

The function URL is public, as the existing app has no sign-in. Anyone with the URL can call it and use your Gemini quota. The function has a concurrency cap of three, but this is not authentication or a spending limit. Add authentication and abuse controls before making the application publicly available, and set AWS and Gemini budget alerts. AWS Lambda, builds, logs, and Gemini usage may incur charges.

The Lambda function packages third-party dependencies on each backend build. If the build reports that no matching Linux wheels are available or the Lambda package exceeds AWS limits, dependencies must be pinned or the packaging strategy changed.
