export default defineEventHandler(async (event) => {
  const version = getRouterParam(event, 'version', { decode: true }) ?? ''
  if (version !== 'latest' && !isReleaseVersion(version)) {
    throw createError({ statusCode: 404, statusMessage: `There is no changelog for ${version}` })
  }
  try {
    return await fetchRelease(version)
  }
  catch (error: unknown) {
    if (riseStatus(error) === 404) throw createError({ statusCode: 404, statusMessage: `There is no changelog for ${version}` })
    throw createError({ statusCode: 502, statusMessage: `Rise did not return the changelog for ${version}`, cause: error })
  }
})
