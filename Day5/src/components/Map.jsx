import React from 'react'

const Map = () => {
    // const data = ["Google", "Microsoft", "Apple", "Facebook"];
    const smartPhones = [
        {
            id: 1,
            model: "Iphone 15 pro max",
            img: "https://maplestore.in/cdn/shop/files/1_iPhone15ProMax_BlueTitanium_dad922f0-0213-4d8b-961b-f87ce9d06000_91ab4b9e-7e99-4804-9e4c-4177e8c4cdab_b589fee7-ad5d-48c9-a2cf-b5dfdf26f008_89e97c19-6c4a-45de-8e6c-5daebe6ac182.png?v=1791186975&width=493",
        },
        {
            id: 2,
            model: "Iphone 16 pro max",
            img: "https://m.media-amazon.com/images/I/41Xyy-VOTfL._SX342_.jpg",
        },
        {
            id: 3,
            model: "Iphone 17 pro max",
            img: "https://m.media-amazon.com/images/I/616-Eh2FbPL._AC_UY327_FMwebp_QL65_.jpg",
        },
    ];

    return (
        <>

            {smartPhones.map((data) => (
                <div key={data.id}>
                    <img style={{ width: "150px" }} src={data.img } alt="" />
                    <h3>{data.model}</h3>
                </div>
            ))}
            {/* {data.map((element, index) =>(
            <div key={Math.random}>
                <h1>{element}</h1>
                </div>
        ))} */}

        </>
    );
};

export default Map
