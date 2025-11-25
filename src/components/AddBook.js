import {useState, useEffect} from 'react';
function AddBook(props){ 
    const {books, setBooks}=props;
    console.log(setBooks+"setBooks");
    const [newBook, setNewBook] = useState(null);
    let name1='';
    let writer1='';
    let price1='';
    let amount1="";
    let precentToPay1="";
    let categories1="";
    function send(){
        //props.setBooks(prevBooks=> prevBooks.concat({name: name1, writer: writer1, price: price1, amount: amount1, precentToPay: precentToPay1, categories: categories1}))
        setNewBook({name: name1, writer: writer1, price: price1, amount: amount1, precentToPay: precentToPay1, categories: categories1});
    }
    async function postData() {
        const res = await fetch('http://localhost:3000/api', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify()
        });
        const data = await res.json(newBook);
        if (data.code > 0) setBooks(prevBooks => prevBooks.concat(data));
        }
        useEffect(() => {
            //the if is required for the first render, useEffect is always called then
            if (newBook == null) return;
            postData(); 
            }, [newBook])
    return(
     <>
       <h1>Add Book</h1>
       <p>name</p> <input onBlur={(e)=>name1=e.target.value}></input>
       <p>writer</p> <input onBlur={(e)=> writer1 = e.target.value}></input>
       <p>price</p><input onBlur={(e)=> price1 = e.target.value}></input>
       <p>amount</p> <input onBlur={(e)=> amount1 = e.target.value}></input>
       <p>precentToPay</p> <input onBlur={(e)=> precentToPay1 = e.target.value}></input>
       <p>categories</p> <input onBlur={(e)=> categories1 = e.target.value}></input>
        <button onClick={send}>add</button>
     </>
    )
}
export default AddBook;