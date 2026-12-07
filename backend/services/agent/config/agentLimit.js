const DEFAULT_LIMITS = {
    chat: 20,
    coding: 5,
    pdf: 5,
    pdfRag: 5,
    ppt: 5,
    vision: 3,
    image: 3,
    imageAnalyzer: 5,
    search: 5,
}

const getLimit = (agent) => {
    const environmentLimit = Number(process.env[`AGENT_LIMIT_${agent.toUpperCase()}`])
    if (Number.isInteger(environmentLimit) && environmentLimit >= 0) {
        return environmentLimit
    }
    return DEFAULT_LIMITS[agent] ?? DEFAULT_LIMITS.chat
}

const normalizeAgent = (agent) => {
    const normalized = String(agent || "chat").toLowerCase()

    if (normalized === "image" || normalized === "vision") {
        return "vision"
    }
    if (normalized === "pdfrag") {
        return "pdfRag"
    }

    return normalized
}

const limitEntries = new Map()
const cleanupTimer = setInterval(() => {
    const now = Date.now()
    for (const [key, entry] of limitEntries) {
        if (entry.resetAt <= now) {
            limitEntries.delete(key)
        }
    }
}, 60_000)

if (typeof cleanupTimer.unref === "function") {
    cleanupTimer.unref()
}

export const checkAgentLimit = async (userId, agent)=>{
    if (!userId) {
        const error = new Error("A user ID is required to check agent limits")
        error.status = 400
        throw error
    }

    const normalizedAgent = normalizeAgent(agent)
    const max = getLimit(normalizedAgent)
    const key = `rate:${userId}:${normalizedAgent}`
    const windowSeconds = Math.max(1, Number(process.env.AGENT_LIMIT_WINDOW_SECONDS) || 60)
    const now = Date.now()
    let entry = limitEntries.get(key)
    if (!entry || entry.resetAt <= now) {
        entry = {
            count: 0,
            resetAt: now + windowSeconds * 1000,
        }
        limitEntries.set(key, entry)
    }
    entry.count += 1
    const remainingSeconds = Math.max(0, Math.ceil((entry.resetAt - now) / 1000))

    if (entry.count > max) {
        const minutes = Math.floor(remainingSeconds / 60)
        const seconds = remainingSeconds % 60
        const time = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`

        const error = new Error(`Rate limit exceeded for ${normalizedAgent}`)
        error.status = 429
        error.data = {
            success: false,
            agent: normalizedAgent,
            limit: max,
            remaining: 0,
            remainingTime: remainingSeconds,
            retryAfter: time,
            message: `You have reached the ${normalizedAgent} limit (${max} requests/${windowSeconds === 60 ? "minute" : `${windowSeconds} seconds`}). Try again in ${time}.`
        }
        throw error
    }

    return {
        remaining: max-entry.count,
        limit: max,
        agent: normalizedAgent,
        resetInSeconds: remainingSeconds,
    }
}