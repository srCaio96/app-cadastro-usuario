import { useState, useEffect } from 'react';
import Main from '../main/Main';

import {
    getUsers,
    createUser,
    updateUser,
    deleteUser
} from '../../services/userService';
import UserForm from '../userForm/UserForm';
import UserTable  from '../userTable/UserTable';

const headerProps = {
    title: 'Usuários',
    subtitle: 'Cadastro de usuários: Incluir, Listar, Alterar e Excluir!'
};

const initialState = {
    name: '',
    email: ''
};

export default function UserCrud() {
    const [user, setUser] = useState(initialState);
    const [list, setList] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState('');
    const [message, setMessage] = useState({
        text: '',
        type: ''
    });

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

    const clear = () => {
        setUser({ ...initialState });
        setMessage({ text: '', type: '' });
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

    const validate = () => {
        if (!user.name.trim()) {
            setMessage({
                text: 'Informe o nome.',
                type: 'danger'
            });
            return false;
        }

        if (!user.email.trim()) {
            setMessage({
                text: 'Informe o e-mail.',
                type: 'danger'
            });
            return false;
        }

        return true;
    };

    const save = (e) => {
        e.preventDefault();

        const userData = {
          ...user,
          name: user.name.trim(),
          email: user.email.trim()
        };

        if (!validate()) return;

        const name = userData.name.trim();
        const email = userData.email.trim();

        if (!name) {
            setMessage({
                text: 'O nome é obrigatório.',
                type: 'danger'
            });
            return;
        };

        if (!email) {
            setMessage({
                text: 'O e-mail é obrigatório.',
                type: 'danger'
            });
            return;
        };

        const isEditing = Boolean(user.id);

        setSaving(true);

        const request = isEditing
            ? updateUser(user.id, user)
            : createUser(userData);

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

    const filteredList = list.filter(user => {
        const searchTerm = search.toLowerCase();

        return (
            user.name.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm)
        );
    });

    return (
        <Main {...headerProps}>
            <UserForm
                user={user}
                onChange={updateField}
                onSubmit={save}
                onClear={clear}
                saving={saving} 
            />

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

            {   
                !loading && 
                !error && 
                <UserTable
                    list={filteredList}
                    search={search}
                    onSearch={setSearch}
                    onLoad={load}
                    onRemove={remove}
                    deletingId={deletingId}
                />
            }
        </Main>
    );
}