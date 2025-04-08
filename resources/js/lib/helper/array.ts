export function chunk(array: Array<any>, size: number) {
  const chunked_arr: any = [];
  let index = 0;
  while (index < array.length) {
    chunked_arr.push(array.slice(index, size + index));
    index += size;
  }
  return chunked_arr;
}

export function groupBy(
  array: Array<any>,
  name: string | ((item: any) => string)
) {
  return array.reduce((group, item) => {
    const value = typeof name === "function" ? name(item) : item[name];
    group[value] = group[value] ?? [];
    group[value].push(item);
    return group;
  }, {});
}

export function extract(
  array: Array<any>,
  name: string | ((item: any) => string)
) {
  return Object.values(
    array.reduce((list, item) => {
      const value = typeof name === "function" ? name(item) : item[name];
      if (!Object.hasOwn(list, value)) {
        list[value] = item;
      }
      return list;
    }, {})
  );
}

export type TreeDisplayOptions = {
  filterBy?: string;
  filterValue?: any;
  prefix?: string;
  level?: number;
  delimiter?: string;
};

export function displayTree(
  callback: (
    item: any,
    prefix: string,
    level: number,
    hasChildren: boolean
  ) => any,
  items: any[],
  {
    filterBy = "parent_id",
    filterValue = null,
    prefix = "",
    level = 0,
    delimiter = "|__",
  }: any
): any[] {
  let out: any = [];
  const chunk = items.filter((item: any) => item[filterBy] === filterValue);
  chunk.forEach((item: any) => {
    const children = displayTree(callback, items, {
      filterBy,
      filterValue: item.id,
      prefix: `${prefix}${delimiter}`,
      level: level + 1,
      delimiter,
    });
    out.push(callback(item, prefix, level, children.length > 0));
    out = [...out, ...children];
  });
  return out;
}

// export function flat2tree(
//   items: Array<any>,
//   filterBy = "parent_id",
//   filterValue: any = null
// ) {
//   const list: any = {};
//   items.forEach((item: any) => {
//     if (Object.hasOwn(item, filterBy)) {
//       if (item[filterBy] === filterValue) {
//         list[item.id] = {
//           ...item,
//           children: flat2tree(items, filterBy, item.id),
//         };
//         if (!list[item.id].children.length) {
//           list[item.id].children = null;
//         }
//       }
//     } else {
//       throw new Error(`Property ${filterBy} not exist in object provided`);
//     }
//   });
//   return Object.values(list);
// }

// biome-ignore lint/complexity/noBannedTypes: <explanation>
export function flat2tree<T extends {} = {}>(
  data: Array<T>,
  identity = "id",
  parentKey = "parent_id",
  parentValue: any = null,
  childrenName = "children"
) {
  const out: any = [];
  data
    .filter((item) => item[parentKey] === parentValue)
    .forEach((item) => {
      const children = flat2tree(data, identity, parentKey, item[identity]);
      if (children.length > 0) {
        out.push({
          ...item,
          [childrenName]: children,
        });
      } else {
        out.push({ ...item });
      }
    });
  return out;
}

// biome-ignore lint/complexity/noBannedTypes: <explanation>
export function tree2flat<T extends {} = {}>(
  data: Array<T>,
  childrenName = "children",
  out: Array<T> = []
) {
  data.forEach((item) => {
    out.push(item);
    if (
      Object.hasOwn(item, childrenName) &&
      Array.isArray(item[childrenName]) &&
      item[childrenName].length > 0
    ) {
      tree2flat(item[childrenName], childrenName, out);
    }
  });
  return out;
}

export const move = (data: any[], oldIndex: number, newIndex: number) => {
  const list: any[] = [...data];
  const element = list[oldIndex];
  list.splice(oldIndex, 1);
  list.splice(newIndex, 0, element);
  return list;
};

export const reArrange = (data: any[], ids: any[]) => {
  const list: any[] = [...data];
  const order = {};

  ids.forEach((a, i) => {
    order[`${a}`] = i;
  });

  list.forEach((item) => {
    if (!Object.hasOwn(order, `${item.id}`)) {
      order[`${item.id}`] = Object.keys(order).length;
    }
  });

  list.sort((a, b) => {
    return order[`${a.id}`] - order[`${b.id}`];
  });

  return list;
};
