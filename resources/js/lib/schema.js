import { z } from "zod"

 export const folderSchema = z.object({
  folder_name: z.string().nonempty({message: 'Folder name is required'}),
})