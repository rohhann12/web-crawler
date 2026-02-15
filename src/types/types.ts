export interface UrlTask {
  url: string
  normalizedUrl: string
  domain: string
  depth: number
}

export interface FetchResult {
  url: string
  statusCode: number
  htmlBlobPath: string
}

export interface ParseResult {
  url: string
  textBlobPath: string
  extractedUrls: string[]
  contentHash: string
}

export interface RobotsRules {
  allowed: boolean
  crawlDelaySeconds: number | null
}
