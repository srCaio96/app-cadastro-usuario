import { useState, useEffect } from 'react';
import Main from '../main/Main';

import {
    getUsers,
    createUser,
    updateUser,
    deleteUser
} from '../../services/userService';

const headerProps = {
    title: 'Usuários',
    subtitle: 'Cadastro de usuários: Incluir, Listar, Alterar e Excluir!'
};

const initialState = {
    name: '',
    email: ''
};

export default function UserCrud() {

    // 1. Estados
    const [user, setUser] = useState(initialState);
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState('');
    const [message, setMessage] = useState({
        text: '',
        type: ''
    });

    // 2. Consulta inicial à API
    useEffect(() => {
        getUsers()
            .then(resp => {
                setList(resp.data);
                setLoading(false);
                setError('');
            })
            .catch(error => {
                setLoading(false);
                setError('Não foi possível carregar os usuários.');

                console.error('Erro ao buscar usuários:', error);
            });
    }, []);

    // 3. Funções auxiliares
    const clear = () => {
        setUser({ ...initialState });
    };

    const updateField = (event) => {
        const { name, value } = event.target;

        setUser(prevUser => ({
            ...prevUser,
            [name]: value
        }));
    };

    const getUpdatedList = (currentList, user, add = true) => {
        const updatedList = currentList.filter(u => u.id !== user.id);

        if (add) updatedList.unshift(user);

        return updatedList;
    };

    // 4. Operações CRUD
    const save = () => {
        const isEditing = Boolean(user.id);

        setSaving(true);

        const request = isEditing
            ? updateUser(user.id, user)
            : createUser(user);

        request
            .then(resp => {
                const updatedUser = resp.data;
                setList(prevList => getUpdatedList(prevList, updatedUser));

                clear();

                setMessage({
                    text: isEditing
                        ? 'Usuário atualizado com sucesso!'
                        : 'Usuário cadastrado com sucesso!',
                    type: 'success'
                });
            })
            .catch(error => {
                const errorMessage = error.response?.data?.message
                    || 'Não foi possível salvar o usuário.';

                setMessage({
                    text: errorMessage,
                    type: 'danger'
                });

                console.error('Erro ao salvar usuário:', error);
            })
            .finally(() => {
                setSaving(false);
            });
    };

    const load = (user) => {
        setUser({ ...user });
    };

    const remove = (user) => {
        setDeletingId(user.id);

        deleteUser(user.id)
            .then(() => {
                setList(prevList => getUpdatedList(prevList, user, false));

                setMessage({
                    text: 'Usuário excluído com sucesso!',
                    type: 'success'
                });
            })
            .catch(error => {
                const errorMessage = error.response?.data?.message
                    || 'Não foi possível excluir o usuário.';

                setMessage({
                    text: errorMessage,
                    type: 'danger'
                });

                console.error('Erro ao excluir usuário:', error);
            })
            .finally(() => {
                setDeletingId(null);
            });
    };

    // 5. Formulário
    const renderForm = () => {
        return (
            <div className="form">
                <div className="row">
                    <div className="col-12 col-md-6">
                        <div className="form-group">
                            <label>Nome</label>
                            <input
                                type="text"
                                className="form-control"
                                name="name"
                                value={user.name}
                                onChange={updateField}
                                placeholder="Digite o nome..."
                            />
                        </div>
                    </div>

                    <div className="col-12 col-md-6">
                        <div className="form-group">
                            <label>E-mail</label>
                            <input
                                type="text"
                                className="form-control"
                                name="email"
                                value={user.email}
                                onChange={updateField}
                                placeholder="Digite o e-mail..."
                            />
                        </div>
                    </div>
                </div>

                <hr />

                <div className="row">
                    <div className="col-12 d-flex justify-content-end">
                        <button
                            className="btn btn-primary"
                            onClick={save}
                            disabled={saving}
                        >
                            {saving ? 'Salvando...' : 'Salvar'}
                        </button>

                        <button
                            className="btn btn-secondary ml-2"
                            onClick={clear}
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    // 6. Linhas da tabela
    const renderRows = () => {
        return list.map(user => (
            <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                    <button
                        className="btn btn-warning mt-1 ml-1"
                        onClick={() => load(user)}
                    >
                        <i className="fa fa-pencil"></i>
                    </button>

                    <button
                        className="btn btn-warning mt-1 ml-1"
                        onClick={() => remove(user)}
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

    // 7. Tabela
    const renderTable = () => {
        return (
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
                    {renderRows()}
                </tbody>
            </table>
        );
    };

    // 8. Interface principal
    return (
        <Main {...headerProps}>
            {renderForm()}

            {message.text && (
                <div className={`alert alert-${message.type} mt-3`}>
                    {message.text}
                </div>
            )}

            {loading && (
                <p>Carregando usuários...</p>
            )}

            {error && (
                <div className="alert alert-danger mt-3">
                    {error}
                </div>
            )}

            {!loading && !error && renderTable()}
        </Main>
    );
}
