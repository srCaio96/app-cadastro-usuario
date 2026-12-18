export default function UserForm({ 
    user, 
    errors,
    onChange, 
    onBlur,
    onSubmit, 
    onClear, 
    saving,
}) {
    return (
        <form 
            onSubmit={onSubmit} 
            className="form"
        >
            <div className="row">
                <label>Nome</label>
                <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={user.name}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder="Digite o nome..."
                    required
                />
                {errors.name && (
    <span className="text-danger">
        {errors.name}
    </span>
)}
            </div>

            <div className="row">
                <label>E-mail</label>
                <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={user.email}
                    onChange={onChange}
                    placeholder="Digite o e-mail..."
                    required
                />
                {errors.email && (
    <span className="text-danger">
        {errors.email}
    </span>
)}
            </div>

            <hr />

            <div className="row">
                <div className="col-12 d-flex justify-content-end">
                    <button
                        className="btn btn-primary"
                        disabled={saving}
                        type="submit"
                    >
                        {saving ? 'Salvando...' : 'Salvar'}
                    </button>

                    <button
                        className="btn btn-secondary ml-2"
                        onClick={onClear}
                        type="button"
                    >
                        Cancelar
                    </button>
                </div>
            </div>
        </form>
    );
}