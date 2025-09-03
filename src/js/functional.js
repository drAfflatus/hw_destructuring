export function getDimension(dim) {
  let retDim = [];
  if (dim.hasOwnProperty('special')) {
    for (let item of dim['special']) {
      const { id, name, icon, description = 'Описание не доступно' } = item;
      retDim.push({ id: id, name: name, icon: icon, description: description });
    }
    return retDim;
  } else {
    return 'Персонаж не имеет спецатак';
  }
}
