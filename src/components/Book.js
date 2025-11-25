import { getAllByDisplayValue } from '@testing-library/react';
import './Book.css'
import { useState } from 'react';
function Book(props){
    const {name, writer, price, amount, precentToPay, categories, rating, ratingsNum,books, setBooks, setTopBook, topBook}= props;
    const [isChoose, setIsChoose] = useState(false);
    console.log(books)
    const bc = Array.isArray(books) ? [...books] : [];
    function Rating()
    {
        let b= bc.find(item=>item.name == name)
        b.rating+=1;
        b.ratingsNum+=1;
        setBooks([...bc]);
        books.sort((a,b)=>(b.rating/b.ratingsNum)-(a.rating/a.ratingsNum))
        setTopBook(bc.slice(0,3))
    }
        return (
            <span>
            <h1>Book Details</h1>
            <p>name: {name}</p>
            <p>writer: {writer}</p>
            <p>category: {[categories]}</p>
            <p>price: {price}</p>
            <p>amount: {amount}</p>
            {precentToPay <0.9?
            <p className='m'>priceToPay: {precentToPay*price}</p>:
            <p>priceToPay: {precentToPay*price}</p>
            }
            {amount==0 && <p className='n'>finished</p>}
            {amount>0 &&
            <button onClick={()=>console.log(name+" הוספת את ")}>Click me</button>
            } 
            <p>Satisfaction</p><input type='range' min='1' max='5' onChange={Rating}></input> 
            {isChoose== true && <p className='n'>choose</p>}
            <button onClick={(e)=>{isChoose==false? setIsChoose(true): setIsChoose(false)}}>choose me</button>
            <p>update amount</p><input></input>
           </span>
    
)
}
export default Book;