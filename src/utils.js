import {specificwords} from "./words";

export default function getrandom(){
    
    const randomword=Math.floor(Math.random() * specificwords.length);
    return specificwords[randomword]

}