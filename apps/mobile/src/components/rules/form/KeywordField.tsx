import { TextField } from '../../ui/fields/TextField'

const KEYWORD_SCOPE =
  'Bloqueia pesquisas com essa palavra no Google Chrome e no Samsung Internet deste celular, e ' +
  'nos navegadores do computador com a extensão.'

type KeywordFieldProps = {
  keyword: string
  onKeywordChange: (keyword: string) => void
}

export function KeywordField({ keyword, onKeywordChange }: KeywordFieldProps) {
  return (
    <TextField
      label="Palavra ou frase"
      hint={KEYWORD_SCOPE}
      placeholder="Ex.: aposta online"
      value={keyword}
      onChangeText={onKeywordChange}
    />
  )
}
