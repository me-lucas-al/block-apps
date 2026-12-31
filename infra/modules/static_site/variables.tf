variable "name_prefix" {
  description = "Prefixo dos recursos, por exemplo block-apps-dev."
  type        = string
}

variable "site_name" {
  description = "Nome curto do site, usado no bucket e na política de cabeçalhos, por exemplo admin ou web."
  type        = string

  validation {
    condition     = can(regex("^[a-z0-9]+(-[a-z0-9]+)*$", var.site_name))
    error_message = "site_name deve ter só letras minúsculas, números e hífens."
  }
}

variable "origin_access_control_name" {
  description = "Nome do Origin Access Control. Nulo usa <prefixo>-<site>-site-oac."
  type        = string
  default     = null
}

variable "aws_region" {
  description = "Região da AWS para compor as origens do Cognito no CSP."
  type        = string
  default     = "sa-east-1"
}

variable "api_connect_src" {
  description = "Origem da API para o connect-src do CSP. Vazio usa a região atual."
  type        = string
  default     = ""
}

variable "hosted_login_domain" {
  description = "Domínio completo do login hospedado do Cognito (sem https://) para a diretiva connect-src do CSP."
  type        = string
}

variable "custom_domain" {
  description = "Domínio próprio do site e o certificado de us-east-1 que o cobre. Nulo usa o endereço do CloudFront."
  type = object({
    host            = string
    certificate_arn = string
  })
  default = null
}

variable "tags" {
  description = "Tags aplicadas aos recursos."
  type        = map(string)
  default     = {}
}
