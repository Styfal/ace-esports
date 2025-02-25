import { Spade, Heart, Club, Diamond } from "lucide-react"

export function Teams() {
    return(
     <section className="w-full py-16 relative bg-black overflow-hidden">
         {[...Array(100)].map((_, index) => (
          <div key={index} className="flex justify-center items-center">
            {index % 4 === 0 && <Spade size={64} className="text-gray-500 opacity-30" />}
            {index % 4 === 1 && <Heart size={64} className="text-gray-500 opacity-30" />}
            {index % 4 === 2 && <Club size={64} className="text-gray-500 opacity-30" />}
            {index % 4 === 3 && <Diamond size={64} className="text-gray-500 opacity-30" />}
          </div>
        ))}
        </section>
    )
}