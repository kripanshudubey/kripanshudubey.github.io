# SecureCloud Platform — Project Charter

**Status:** Design baseline  
**Project type:** Independent, hands-on engineering initiative  
**Owner:** Kripanshu Dubey

## 1. Purpose

SecureCloud Platform is a practical engineering project to design, implement and validate a secure, repeatable cloud and platform foundation. It brings together infrastructure as code, identity and network controls, workload delivery, security validation and operational readiness.

The goal is not to assemble a long list of tools. The goal is to demonstrate engineering judgement through a working system, documented trade-offs, automated checks and reproducible evidence.

> This document defines the intended scope. It does not claim that the architecture or controls have already been implemented.

## 2. Engineering objectives

The project will demonstrate that the platform can:

1. Provision infrastructure through version-controlled Terraform.
2. Apply least-privilege identity and explicit network boundaries.
3. Deploy a containerised workload through a repeatable delivery workflow.
4. run security and policy checks before changes are accepted.
5. Produce useful operational signals and actionable findings.
6. Be tested, documented, cost-controlled and safely torn down.

## 3. Constraints and design boundaries

| Constraint | Design response |
|---|---|
| Limited cloud spend (target below ₹2,000/month) | Local-first development; cloud resources are short-lived and explicitly cost-reviewed. |
| Developer workstation has 16 GB RAM | Keep the local cluster and supporting services lightweight; avoid running a large toolchain simultaneously. |
| Learning and evidence must be reproducible | Pin tool versions, document prerequisites, provide commands and capture test output. |
| No production customer data | Use synthetic workloads and non-sensitive test data only. |
| No claim of production deployment | Clearly label this as an independent lab project and publish only verified results. |

Cloud spend is a target, not a guarantee. Actual cost depends on region, usage, pricing changes and resources left running. Budget alerts and teardown checks must be part of the implementation before cloud resources are created.

## 4. Initial scope

### Included

- Terraform-based infrastructure and reusable modules.
- AWS identity, network and encryption foundations appropriate to a sandbox.
- Container build and local Kubernetes workload deployment.
- CI workflow for formatting, validation, tests and security checks.
- Secret-handling practices that avoid committing credentials.
- Basic logging, metrics and operational health checks.
- Threat model, architecture decision records and implementation evidence.
- Cost visibility, resource inventory and teardown procedure.

### Explicitly out of scope for the first iteration

- A production multi-account landing zone.
- A highly available, always-on managed Kubernetes cluster.
- Real customer data or production credentials.
- Claims of regulatory certification or production compliance.
- Expensive enterprise security products where a safe, suitable free alternative exists.
- Multi-region disaster recovery before the core platform is working.

These may be explored later if they add demonstrable engineering value and fit the cost envelope.

## 5. Architecture principles

1. **Least privilege:** identities receive only the permissions required for their task.
2. **Secure defaults:** encryption, private networking and restricted ingress are preferred where practical.
3. **Immutable and reviewable changes:** infrastructure and delivery configuration are version-controlled.
4. **Separation of concerns:** infrastructure, workload, policy and operational configuration remain understandable and testable.
5. **Fail safely:** invalid configuration, exposed secrets or failed mandatory checks should stop the delivery path.
6. **Observable operation:** health, logs and security findings should be inspectable.
7. **Cost is an engineering requirement:** resources need an owner, purpose, expected lifetime and teardown path.

## 6. Threat model — initial questions

The detailed threat model will be maintained as the design becomes concrete. The first iteration will explicitly consider:

| Threat | Initial control direction | Evidence to produce |
|---|---|---|
| Leaked cloud credentials | No static credentials in source; use supported short-lived authentication where possible | Secret scan and documented authentication flow |
| Excessive permissions | Narrow IAM policies and scoped workload identity | Policy review and negative permission test |
| Publicly exposed services or storage | Explicit ingress rules; private-by-default resources | Terraform plan review and configuration checks |
| Vulnerable container image | Image scanning and defined severity policy | Scanner report and pipeline result |
| Infrastructure drift or unsafe changes | Reviewed Terraform plans and automated validation | CI logs and plan artefact where safe |
| Secrets in build logs or artefacts | Secret references, redaction and restricted artefacts | Test evidence and workflow review |
| Uncontrolled cloud spend | Budget alerts, resource inventory and teardown checklist | Cost-control checklist and cleanup verification |

The controls above are design intentions until implemented and tested.

## 7. Delivery stages and exit criteria

### Stage 0 — Design baseline
- Confirm scope, constraints, trust boundaries and threat scenarios.
- Record initial architecture decisions.
- Define the minimum viable workload and evidence format.

**Exit:** reviewed project charter, threat-model baseline and first ADRs.

### Stage 1 — Local engineering foundation
- Establish a reproducible local toolchain.
- Validate container build and lightweight Kubernetes deployment.
- Add basic application health checks and local test instructions.

**Exit:** a clean local build and deployment can be reproduced from documented steps.

### Stage 2 — Infrastructure as code
- Implement small, modular Terraform components.
- Add formatting, validation and static checks.
- Review IAM, network and encryption configuration before applying.

**Exit:** infrastructure plan passes automated checks and has a documented cost/teardown path.

### Stage 3 — Secure delivery
- Add CI workflow and container security checks.
- Define pass/fail policy and remediation workflow.
- Verify that deliberately unsafe test cases are rejected.

**Exit:** pipeline demonstrates both a passing build and at least one controlled negative test.

### Stage 4 — Operational readiness
- Add health, logs and basic metrics.
- Document incident signals, backup/recovery considerations and cleanup.
- Capture reproducible evidence.

**Exit:** an independent reviewer can deploy, inspect, test and tear down the lab using the documentation.

## 8. Evidence standard

Every completed capability should have at least one verifiable artefact:

- Source code or Terraform module.
- Automated test or policy check.
- CI run or command output.
- Architecture diagram or ADR.
- Screenshot/log/report with secrets and sensitive identifiers removed.

A feature is not marked complete merely because its configuration exists. It must be executed and validated.

## 9. Initial architecture decisions to record

The following decisions are intentionally open until the design and cost implications are checked:

- AWS region and exact resource set.
- Local Kubernetes distribution and resource limits.
- Cloud authentication method for local and CI execution.
- Terraform state backend and access model.
- Container registry choice.
- Security scanner and severity thresholds.
- Logging and metrics stack.

Each decision will be recorded in an ADR with context, options, trade-offs, decision and consequences.

## 10. Definition of done

The first release is complete when a reviewer can:

1. Understand the architecture and trust boundaries.
2. Reproduce the local workload deployment.
3. Inspect Terraform and security controls.
4. Run automated validation and see expected pass/fail behaviour.
5. Review operational and cost controls.
6. Tear down cloud resources without relying on undocumented manual steps.

**Project integrity rule:** distinguish planned, implemented and validated capabilities. Never present a planned control as a working control, or a lab result as a production outcome.
