import React, { useState, useEffect } from 'react';
const endereco_servidor = process.env.REACT_APP_BACKEND || 'http://localhost:8000';
export default function App(){
  const [clientes, setClientes] = useState([]);
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [resultado, setResultado] = useState('');
  const [editingId, setEditingId] = useState(null);
  useEffect(()=>{ fetch(`${endereco_servidor}/clientes`).then(r=>r.json()).then(setClientes); }, []);
  const limpar = ()=>{ setNome(''); setCpf(''); setEditingId(null); }
  const enviar = async (e)=>{ e.preventDefault();
    const dados = { nome, cpf };
    if (editingId){
      const res = await fetch(`${endereco_servidor}/cliente/${editingId}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(dados) });
      const j = await res.json(); setResultado(j.message);
    } else {
      const res = await fetch(`${endereco_servidor}/cliente`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(dados) });
      const j = await res.json(); setResultado(j.message);
    }
    const cl = await (await fetch(`${endereco_servidor}/clientes`)).json();
    setClientes(cl); limpar();
  }
  const editar = async (id)=>{
    const c = await (await fetch(`${endereco_servidor}/cliente/${id}`)).json();
    setNome(c.nome||''); setCpf(c.cpf||''); setEditingId(id);
  }
  const excluir = async (id)=>{
    const res = await fetch(`${endereco_servidor}/cliente/${id}`, { method:'DELETE' });
    const j = await res.json(); setResultado(j.message);
    setClientes(await (await fetch(`${endereco_servidor}/clientes`)).json());
  }
  return (<div style={{padding:20,fontFamily:'Arial'}}>
    <h1>Cadastro Cliente</h1>
    <form onSubmit={enviar}>
      <div>
        <label>Nome: <input value={nome} onChange={e=>setNome(e.target.value)} /></label>
      </div>
      <div>
        <label>CPF: <input value={cpf} onChange={e=>setCpf(e.target.value)} /></label>
      </div>
      <div style={{marginTop:8}}>
        <button type="submit">{editingId? 'Atualizar':'Cadastrar'}</button>
        <button type="button" onClick={limpar} style={{marginLeft:8}}>Limpar</button>
      </div>
    </form>
    <p>Resultado: {resultado}</p>
    <hr />
    <h2>Lista de clientes</h2>
    <table border="1" cellPadding="6">
      <thead><tr><th>Id</th><th>Nome</th><th>CPF</th><th>Ações</th></tr></thead>
      <tbody>
        {clientes.map(c=>(
          <tr key={c.clienteId}>
            <td>{c.clienteId}</td>
            <td>{c.nome}</td>
            <td>{c.cpf}</td>
            <td>
              <button onClick={()=>editar(c.clienteId)}>Editar</button>
              <button onClick={()=>excluir(c.clienteId)} style={{marginLeft:6}}>Excluir</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>);
}
