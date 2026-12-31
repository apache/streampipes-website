---
id: go-client-management
slug: /go-client/adapters-and-pipelines
title: Manage Adapters and Pipelines
sidebar_label: Adapters and Pipelines
description: "List StreamPipes adapters and pipelines in Go, find their IDs and check the result of a start or stop operation."
---

<!--
  ~ Licensed to the Apache Software Foundation (ASF) under one or more
  ~ contributor license agreements.  See the NOTICE file distributed with
  ~ this work for additional information regarding copyright ownership.
  ~ The ASF licenses this file to You under the Apache License, Version 2.0
  ~ (the "License"); you may not use this file except in compliance with
  ~ the License.  You may obtain a copy of the License at
  ~
  ~    http://www.apache.org/licenses/LICENSE-2.0
  ~
  ~ Unless required by applicable law or agreed to in writing, software
  ~ distributed under the License is distributed on an "AS IS" BASIS,
  ~ WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  ~ See the License for the specific language governing permissions and
  ~ limitations under the License.
  ~
  -->

Before starting or stopping a resource, check its ID and running state. The example below only reads the resources your account can access.

## List resources

Use the same module, local address and credentials as in the [Quickstart](04_go-client-quickstart.md).
Create a `resources` directory inside the module and save this program as `resources/main.go`.

```go
package main

import (
	"fmt"
	"log"
	"os"

	"github.com/apache/streampipes/streampipes-client-go/streampipes"
	"github.com/apache/streampipes/streampipes-client-go/streampipes/config"
)

func main() {
	client, err := streampipes.NewStreamPipesClient(config.StreamPipesClientConfig{
		Url: "http://localhost:80",
		Credential: config.StreamPipesApiKeyCredentials{
			UserName: os.Getenv("SP_USER"),
			ApiKey:   os.Getenv("SP_API_KEY"),
		},
	})
	if err != nil {
		log.Fatal(err)
	}

	adapters, err := client.Adapter().GetAllAdapter()
	if err != nil {
		log.Fatal(err)
	}
	for _, a := range adapters {
		fmt.Printf("Adapter  %s  %s  running=%t\n", a.ElementID, a.Name, a.Running)
	}

	pipelines, err := client.Pipeline().GetAllPipeline()
	if err != nil {
		log.Fatal(err)
	}
	for _, p := range pipelines {
		fmt.Printf("Pipeline %s  %s  running=%t\n", p.PipelineId, p.Name, p.Running)
	}
}
```

Run the program from the module directory.

```bash
go run ./resources
```

An installation with one adapter and one pipeline might print these two lines.

```text
Adapter  adapter-123  Pump simulator  running=true
Pipeline pipeline-456  Store pump readings  running=false
```

## Manage an adapter

Use the adapter instance's `ElementID`, such as `adapter-123` above. Several instances can share the same adapter type.

| Task | Go call |
| --- | --- |
| Read the current state | `client.Adapter().GetSingleAdapter(id)` |
| Start the adapter | `client.Adapter().StartSingleAdapter(id)` |
| Stop the adapter | `client.Adapter().StopSingleAdapter(id)` |

Start and stop require write access and return an error if the request fails.
Stopping an adapter interrupts the input to downstream pipelines.

## Manage a pipeline

Use `PipelineId`, such as `pipeline-456` above. Read `Running` on the pipeline to check its current state.
For a failed start, inspect the most recent messages with `GetSinglePipelineStatus`.

| Task | Go call |
| --- | --- |
| Read the current state | `client.Pipeline().GetSinglePipeline(id)` |
| Get up to five recent messages | `client.Pipeline().GetSinglePipelineStatus(id)` |
| Start the pipeline | `client.Pipeline().StartSinglePipeline(id)` |
| Stop the pipeline | `client.Pipeline().StopSinglePipeline(id)` |

Starting a pipeline can send data to external systems. Both operations require write access.
When starting or stopping a pipeline, check the request error and the operation's `Success` field.
If the operation fails, `ElementStatus` describes the individual steps.

See the [Go API reference](04_go-client-reference.md) for configuration fields and method signatures.
