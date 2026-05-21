import PageAnimation from '@/layout/PageAnimation'
import React from 'react'

const layout = ({children}:{children:React.ReactNode}) => {
  return (
    <PageAnimation direction="right">
        {children}
    </PageAnimation>
  )
}

export default layout
