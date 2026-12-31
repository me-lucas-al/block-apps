const { readFileSync, writeFileSync } = require('node:fs')
const path = require('node:path')
const { withDangerousMod } = require('expo/config-plugins')

const WORK_MANAGER_PROGUARD_RULES = [
  '-keep class * extends androidx.room.RoomDatabase { <init>(); }',
  '-keep class * extends androidx.work.InputMerger { <init>(); }',
  '-keep class * extends androidx.work.ListenableWorker { <init>(android.content.Context, androidx.work.WorkerParameters); }',
]

function appendMissingProguardRules(existingContent, rules = WORK_MANAGER_PROGUARD_RULES) {
  const existingLines = new Set(existingContent.split(/\r?\n/).map((line) => line.trim()))
  const missingRules = rules.filter((rule) => !existingLines.has(rule))
  if (missingRules.length === 0) return existingContent
  const separator = existingContent.length === 0 || existingContent.endsWith('\n') ? '' : '\n'
  return `${existingContent}${separator}${missingRules.join('\n')}\n`
}

function withWorkManagerProguardRules(config) {
  return withDangerousMod(config, [
    'android',
    (modConfig) => {
      const proguardPath = path.join(modConfig.modRequest.platformProjectRoot, 'app', 'proguard-rules.pro')
      const currentContent = readFileSync(proguardPath, 'utf8')
      const updatedContent = appendMissingProguardRules(currentContent)
      if (updatedContent !== currentContent) {
        writeFileSync(proguardPath, updatedContent, 'utf8')
      }
      return modConfig
    },
  ])
}

module.exports = withWorkManagerProguardRules
module.exports.WORK_MANAGER_PROGUARD_RULES = WORK_MANAGER_PROGUARD_RULES
module.exports.appendMissingProguardRules = appendMissingProguardRules
