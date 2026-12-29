variable "aws_region" {
  description = "Região da AWS."
  type        = string
  default     = "sa-east-1"
}

variable "state_bucket_name" {
  description = "Bucket S3 do estado do Terraform, criado pelo bootstrap."
  type        = string
}

variable "github_subject_prefix" {
  description = "Prefixo do claim sub do repositório no formato imutável do GitHub. Consulte com: gh api repos/<dono>/<repo>/actions/oidc/customization/sub"
  type        = string
  default     = "repo:me-lucas-al@133024770/block-apps@1453993356"
}
