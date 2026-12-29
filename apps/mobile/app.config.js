function linkToEasProject(extra, easProjectId) {
  if (!easProjectId) return extra
  return { ...extra, eas: { ...extra?.eas, projectId: easProjectId } }
}

module.exports = ({ config }) => ({
  ...config,
  extra: linkToEasProject(config.extra, process.env.EAS_PROJECT_ID),
  ios: {
    ...config.ios,
    appleTeamId: process.env.APPLE_TEAM_ID ?? config.ios?.appleTeamId,
  },
})
