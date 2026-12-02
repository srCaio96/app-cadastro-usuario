export default function UserTable({ 
    list, 
    search,
    onLoad, 
    onRemove, 
    deletingId,
    onSearch
}) {
    const renderRows = () => {
        return list.map(user => (
            <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                    <button
                        className="btn btn-warning mt-1 ml-1"
                        onClick={() => onLoad(user)}
                    >
                        <i className="fa fa-pencil"></i>
                    </button>

                    <button
                        className="btn btn-warning mt-1 ml-1"
                        onClick={() => onRemove(user)}
                        disabled={deletingId === user.id}
                    >
                        {
                            deletingId === user.id ? 'Excluindo...' : 
                            <i className="fa fa-trash"></i>
                        } 
                    </button>
                </td>
            </tr>
                ));
            };

    return (
        <>
            <input 
                type="search" 
                value={search}
                placeholder="Buscar usuários..." 
                onChange={(e) => onSearch(e.target.value)}
            />

            <h3>Lista de Usuários</h3>

            <table className="table mt-4">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>E-mail</th>
                        <th>Ações</th>
                    </tr>
                </thead>

                <tbody>
                    {list.length === 0 ? (
                        <tr>
                            <td colSpan="4" className="text-center">
                                Nenhum usuário encontrado.
                            </td>
                        </tr>
                    ) : (
                        renderRows()
                    )}
                </tbody>
            </table>
        </>
    );
};