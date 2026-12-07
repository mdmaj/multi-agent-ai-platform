export const getServiceBaseUrl = (value, envName) => {
    if (typeof value !== "string" || value.trim().length === 0) {
        throw new Error(`Missing ${envName} in environment variables`)
    }

    const address = value.trim().replace(/\/+$/, "")
    return /^https?:\/\//i.test(address) ? address : `http://${address}`
}
