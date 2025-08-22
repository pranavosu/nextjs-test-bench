import type { APIGatewayProxyHandler } from "aws-lambda";

import { getAmplifyDataClientConfig } from "@aws-amplify/backend/function/runtime";
import { env } from "$amplify/env/say-hello";
import { Amplify } from "aws-amplify";
import { Schema } from "../../data/resource";
import { generateClient } from "aws-amplify/data";

const { resourceConfig, libraryOptions } = await getAmplifyDataClientConfig(
  env
);

Amplify.configure(resourceConfig, libraryOptions);

const client = generateClient<Schema>();

export const handler: Schema["sayHello"]["functionHandler"] = async (event) => {
  console.log("event", event);
  const { name } = event.arguments;
  const todos = (await client.models.Todo.list()).data;

  return JSON.stringify({ message: `Hello from Lambda ${name}!`, todos });
};
