import { checkList } from './checkList.ts'

// Runs the same check away from the page, so that a very long list does not freeze it
self.onmessage = ({ data }: MessageEvent<string>) => self.postMessage(checkList(data))
