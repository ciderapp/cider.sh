export default defineEventHandler(async () => {
  try {
    return await fetchReleaseList()
  }
  catch (error: unknown) {
    throw createError({ statusCode: 502, statusMessage: 'Rise did not return the changelog list', cause: error })
  }
})
