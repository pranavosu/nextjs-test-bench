"use client";

import { generateClient } from "aws-amplify/api";
import { useState } from "react";
import type { Schema } from "../../amplify/data/resource";
import { Amplify } from "aws-amplify";
import outputs from "@/amplify_outputs.json";
import "@aws-amplify/ui-react/styles.css";
import { Button, Flex } from "@aws-amplify/ui-react";
import { TextField } from "@aws-amplify/ui-react";

Amplify.configure(outputs);

const client = generateClient<Schema>();

export default function TestFunction() {
  const [result, setResult] = useState<any>("");
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState<string | null>(null);

  const callFunction = async () => {
    setLoading(true);
    try {
      const response = await client.queries.sayHello({ name });
      setResult(JSON.parse(response.data!));
    } catch (error) {
      setResult(error);
    }
    setLoading(false);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Test Amplify Function</h1>
      <Flex>
        <TextField
          label="Search"
          labelHidden={true}
          placeholder="Name?"
          onChange={(e) => setName(e.target.value)}
        />
        <Button onClick={callFunction} disabled={loading}>
          {loading ? "Saying..." : "Say"}
        </Button>
      </Flex>
      {result && (
        <pre className="mt-4 p-4 bg-gray-100 rounded overflow-auto">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
