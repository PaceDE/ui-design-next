export interface ButtonProps {
    children: React.ReactNode
    to: string
    theme?: 'red' | 'green'
    customStyle?: string
    variant?: 'heading' | 'title'
}