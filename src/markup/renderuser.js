export const renderuser = (array) => {
    return array.map(el => {
        return `<tr>
                        <th>${el.id}</th>
                        <th>${el.name}</th>
                        <th>${el.age}</th>
                        <th>${el.course}</th>
                        <th>${el.skills}</th>
                        <th>${el.email}</th>
                        <th>${el.isEnrolled ? 'enrolled' : 'not enrolled'}</th>
                    </tr>`

    }).join('');
}