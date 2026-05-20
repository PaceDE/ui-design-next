export type variant = 'heading' | 'title' | 'description'
 
export interface TextProps {
 variant?: variant, 
 customStyle?: string, 
 children: React.ReactNode 
}