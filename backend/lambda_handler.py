"""Adapt the FastAPI app to Lambda and load its Gemini key from Parameter Store."""
import os

import boto3
from mangum import Mangum

parameter_name = os.environ.get("GEMINI_API_KEY_PARAMETER")
if parameter_name:
    parameter = boto3.client("ssm").get_parameter(
        Name=parameter_name, WithDecryption=True
    )
    os.environ["GEMINI_API_KEY"] = parameter["Parameter"]["Value"]

from main import app  # noqa: E402: chains initializes after the key is loaded

handler = Mangum(app, lifespan="off")
