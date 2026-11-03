import Footer from '@/components/custom/footer'
import Navbar from '@/components/custom/navbar'
import React from 'react'

const layout = ({ children }: { children: React.ReactNode }) => {

    //layout
    return (
        <div className='relative'>
            <Navbar className="fixed z-50 top-0" />
            <div>
                {children}
                <Footer />
            </div>
            
        </div>
    )
}

export default layout