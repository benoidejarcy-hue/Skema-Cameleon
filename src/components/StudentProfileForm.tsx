import React from 'react';

const StudentProfileForm = () => {
    return (
        <form>
            <label>
                Nom:
                <input type="text" name="name" />
            </label>
            <label>
                Âge:
                <input type="number" name="age" />
            </label>
            <button type="submit">Soumettre</button>
        </form>
    );
};

export default StudentProfileForm;