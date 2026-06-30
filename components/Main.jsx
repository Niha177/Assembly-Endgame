import React from 'react'

export default function Main() {

    const [data, setData] = React.useState({
        topText: "One does not simply",
        bottomText: "Walk into Mordor",
        imgUrl: "http://i.imgflip.com/1bij.jpg"
    })
    const [allMemes, setAll] = React.useState([])
    

    React.useEffect(() => {

        fetch(`https://api.imgflip.com/get_memes`)
        .then(res => res.json())
        .then(data => setAll(data.data.memes))

    
    
    }, [])

    
    function getMemeImg() {
        const rand = Math.floor(Math.random() * allMemes.length)
        const img = allMemes[rand].url

        setData(prev => ({
            ...prev,
            imgUrl: img
        }))
    }




    function handelChange(event) {
        const {value, name} = event.currentTarget
        //console.log(value)

        setData(prevVal => ({
            ...prevVal,
            [name]: value
        }))
    }

    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange = {handelChange}
                        value = {data.topText}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange = {handelChange}
                        value = {data.bottomText}
                    />
                </label>
                <button onClick = {getMemeImg}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={data.imgUrl} />
                <span className="top">{data.topText}</span>
                <span className="bottom">{data.bottomText}</span>
            </div>
        </main>
    )
}