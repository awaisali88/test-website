export interface Publication {
  title: string
  venue: string
  year: number
  domain: string
}

// Empty by default — section renders conditionally
export const publications: Publication[] = []
