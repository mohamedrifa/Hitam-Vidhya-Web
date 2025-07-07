import React from 'react'
import { providers } from '../data/footer'

const Provider = () => {
  return (
          <div>
            <h4 className="font-bold mb-4 text-[18px]">We Provide</h4>
            <ul className="space-y-2 text-[14px]">
                  {
                    providers.map((provide)=>(
                      <li key={provide.id}>{provide.name}</li>

                      
                    ))
                  }
            </ul>
          </div>
         
  )
}

export default Provider