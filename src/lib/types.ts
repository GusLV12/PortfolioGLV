export type Page = {
  TITLE: string
  DESCRIPTION: string
}

export interface Site extends Page {
  AUTHOR: string
}

export type Links = {
  TEXT: string
  HREF: string
}[]

export type Socials = {
  NAME: string
  ICON: string
  TEXT: string
  HREF: string
}[]

export interface Experience {
  company: string
  position: string
  start?: string
  end?: string
  tasks: string[]
  highlights: { title: string; text: string }[]
  stack: string[]
}
