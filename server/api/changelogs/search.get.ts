export default defineEventHandler(async () => {
  try {
    return await fetchSearchEntries()
  }
  catch (error: unknown) {
    throw createError({ statusCode: 502, statusMessage: 'Rise did not return the release notes', cause: error })
  }
})
