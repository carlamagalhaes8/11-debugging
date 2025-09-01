async function getBaseEmail(senderName:string): Promise<string>{
    let base = `Olá ${senderName}, gostaria de aplicar para uma vaga`;
    base += "\n estou deixando meu currículo";
    return base;
}

export { getBaseEmail };