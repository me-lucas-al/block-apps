variable "custom_domain" {
  description = "Domínio próprio da API e o certificado regional que o cobre. Nulo usa só o endereço do API Gateway."
  type = object({
    host            = string
    certificate_arn = string
  })
  default = null
}

resource "aws_apigatewayv2_domain_name" "api" {
  count       = var.custom_domain == null ? 0 : 1
  domain_name = var.custom_domain.host
  tags        = var.tags

  domain_name_configuration {
    certificate_arn = var.custom_domain.certificate_arn
    endpoint_type   = "REGIONAL"
    security_policy = "TLS_1_2"
  }
}

resource "aws_apigatewayv2_api_mapping" "api" {
  count       = var.custom_domain == null ? 0 : 1
  api_id      = aws_apigatewayv2_api.main.id
  domain_name = aws_apigatewayv2_domain_name.api[0].id
  stage       = aws_apigatewayv2_stage.default.id
}

output "custom_domain_target" {
  description = "Endereço para onde o registro DNS do domínio próprio aponta. Nulo sem domínio próprio."
  value       = one(aws_apigatewayv2_domain_name.api[*].domain_name_configuration[0].target_domain_name)
}
