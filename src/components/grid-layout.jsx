import React, { useEffect, useState } from 'react'

function Gridlayout() {
    const [count, setCount] = useState(0)
    const [find, setFind] = useState()
    const [bord, setBord] = useState([{
        index: 0,
        className: "n"
    }])
    function Clicked(e) {
        if (e.target.className == "selected") {
            e.target.className = "coich"
            setFind("find dhe sicret")
        }
        else {
            setCount(count + 1)
        }
    }
    useEffect(() => {
        const rand = Math.floor(Math.random() * (100 - 1 + 1) + 1)
        const newbord = []
        let cell
        for (let i = 0; i <= 99; i++) {
            cell = { index: i, className: "n" }
            if (i == rand) {
                cell.className = "selected"
            }
            newbord.push(cell)
        }
        setBord(newbord)
    }, [])
    return (
        <div >
            <h1>{find}</h1>
            clicks:{count}
            <div className='grid'>
                {bord && bord.map((item) => {

                    return (
                        <div className={item.className} onClick={(e) => Clicked(e)} key={item.index}>
                            x
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Gridlayout