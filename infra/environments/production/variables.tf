variable "aws_region" {
  description = "Região da AWS."
  type        = string
  default     = "sa-east-1"
}

variable "root_domain" {
  description = "Domínio raiz na Cloudflare, por exemplo exemplo.com. Passe por TF_VAR_root_domain ou terraform.tfvars, nunca no código."
  type        = string

  validation {
    condition     = can(regex("^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$", var.root_domain))
    error_message = "root_domain deve ser só o domínio em minúsculas, sem https:// nem barra."
  }
}

variable "cloudflare_zone_id" {
  description = "ID da zona do domínio, visível na página do domínio no painel da Cloudflare."
  type        = string
}

variable "lambda_zip_path" {
  description = "Caminho do pacote .zip da API, relativo a esta pasta (gerado por `pnpm --filter @block-apps/backend package`)."
  type        = string
  default     = "../../../packages/backend/dist/lambda.zip"
}

variable "hosted_domain_prefix" {
  description = "Prefixo único do domínio de login do Cognito."
  type        = string
}

variable "initial_admin_email" {
  description = "E-mail do primeiro administrador, que recebe o convite do Cognito (vazio não cria ninguém)."
  type        = string
  default     = ""
}
