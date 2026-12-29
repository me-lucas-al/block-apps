resource "aws_apigatewayv2_authorizer" "cognito" {
  api_id           = aws_apigatewayv2_api.main.id
  name             = "cognito-jwt"
  authorizer_type  = "JWT"
  identity_sources = ["$request.header.Authorization"]

  jwt_configuration {
    issuer   = var.issuer_url
    audience = var.client_ids
  }
}

resource "aws_apigatewayv2_authorizer" "cognito_admin" {
  api_id           = aws_apigatewayv2_api.main.id
  name             = "cognito-jwt-admin"
  authorizer_type  = "JWT"
  identity_sources = ["$request.header.Authorization"]

  jwt_configuration {
    issuer   = var.issuer_url
    audience = [var.admin_client_id]
  }
}
