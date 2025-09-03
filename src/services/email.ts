async function getBaseEmail(senderName:string): Promise<string>{

    let base = await getHeaderText();

    base += `Olá ${senderName}, gostaria de aplicar para uma vaga`;
    base += "\n estou deixando meu currículo";
    return base;
}

async function getHeaderText(): Promise<string>{
    return "Email para você";
}

export { getBaseEmail };