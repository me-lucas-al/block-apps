import { StyleSheet, Text, View } from 'react-native'
import { colors } from '../../../theme'
import { TextField } from '../../ui/TextField'

type KeywordFieldProps = {
  keyword: string
  onKeywordChange: (keyword: string) => void
}

export function KeywordField({ keyword, onKeywordChange }: KeywordFieldProps) {
  return (
    <View style={styles.container}>
      <TextField
        value={keyword}
        onChangeText={onKeywordChange}
        placeholder="Palavra ou frase, ex.: aposta online"
      />
      <Text style={styles.notice}>
        Bloqueia pesquisas com essa palavra no Google Chrome e no Samsung Internet deste celular, e
        nos navegadores do computador com a extensão.
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  notice: { color: colors.muted, fontSize: 12 },
})
