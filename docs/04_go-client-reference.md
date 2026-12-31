---
id: go-client-reference
slug: /go-client/reference
title: Go Client API Reference
sidebar_label: API Reference
description: "Look up the Go client configuration, dataset identifiers and method signatures for the installed version."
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

## Connection settings

`streampipes.NewStreamPipesClient` takes a `config.StreamPipesClientConfig` and returns a client and an error.
It checks the configuration locally. The first API call tests the connection and credentials.

| Field | Value |
| --- | --- |
| `Url` | HTTP address with a port, such as `http://localhost:80`. Omit the trailing slash and backend path. |
| `Credential.UserName` | Email address of the StreamPipes account that created the API key. |
| `Credential.ApiKey` | Key generated under **Profile → API**. |

The [Quickstart](04_go-client-quickstart.md) sets these fields directly. The following constructors create the same configuration.

```go
credentials := config.NewStreamPipesApiKeyCredentials(user, apiKey)
clientConfig := config.NewStreamPipesClientConnectConfig(serverURL, credentials)
```

## Datasets

Call these methods on `client.Datasets()`.

| Method | Result |
| --- | --- |
| `GetAllDatasetMetadata()` | Metadata for the datasets the account can read. |
| `GetSingleDatasetMetadata(elementId)` | Metadata for one dataset, including its `ElementId` and `MeasureName`. |
| `GetSingleDataSeries(datasetId)` | Stored events grouped into `AllDataSeries`. Call `Print()` on the result to display the rows. |

Use `ElementId` for queries that should keep working after a rename. The current `MeasureName` also works.

## Adapters and pipelines

Use `ElementID` for an adapter instance and `PipelineId` for a pipeline.

| Task | `client.Adapter()` | `client.Pipeline()` |
| --- | --- | --- |
| List | `GetAllAdapter()` | `GetAllPipeline()` |
| Look up | `GetSingleAdapter(id)` | `GetSinglePipeline(id)` |
| Create | `CreateAdapter(body)` | `CreatePipeline(body)` |
| Start | `StartSingleAdapter(id)` | `StartSinglePipeline(id)` |
| Stop | `StopSingleAdapter(id)` | `StopSinglePipeline(id)` |
| Delete | `DeleteSingleAdapter(id)` | `DeleteSinglePipeline(id)` |

For pipelines, `GetSinglePipelineStatus(id)` returns recent messages and `UpdateSinglePipeline(pipeline, id)` updates the definition.

See [Adapters and Pipelines](04_go-client-management.md) for a runnable example.

## Method signatures

Run `go doc` from your module directory to see the parameter and return types for the version in `go.mod`.

```bash
go doc github.com/apache/streampipes/streampipes-client-go/streampipes Dataset
go doc github.com/apache/streampipes/streampipes-client-go/streampipes Adapter
go doc github.com/apache/streampipes/streampipes-client-go/streampipes Pipeline
```
