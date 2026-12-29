output "api_url" {
  description = "URL base da API."
  value       = var.custom_domain == null ? aws_apigatewayv2_api.main.api_endpoint : "https://${var.custom_domain.host}"
}

output "api_function_name" {
  description = "Nome da função Lambda das rotas comuns."
  value       = module.api_function.function_name
}

output "admin_function_name" {
  description = "Nome da função Lambda das rotas de administração."
  value       = module.admin_function.function_name
}

output "custom_domain_target" {
  description = "Endereço para onde o registro DNS do domínio próprio aponta. Nulo sem domínio próprio."
  value       = one(aws_apigatewayv2_domain_name.api[*].domain_name_configuration[0].target_domain_name)
}
