variable "custom_domain" {
  description = "Domínio próprio da API e o certificado regional que o cobre. Nulo usa só o endereço do API Gateway."
  type = object({
    host            = string
    certificate_arn = string
  })
  default = null
}
