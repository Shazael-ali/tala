<script setup lang="ts">
import { usetreeSpeciesStore } from '@apps/website/store/treeSpercies';
import { ref, onMounted, onUnmounted } from 'vue';

const treeSpeciesStore = usetreeSpeciesStore();

interface SelectedItem {
    dropdownId: number;
    option: { id: number; name: string };
}

const selectedCategories = ref<SelectedItem[]>([]);

const activeDropdownId = ref<number | null>(null);

const toggleDropdown = (dropdownId: number) => {
    if (activeDropdownId.value === dropdownId) {
        activeDropdownId.value = null;
    } else {
        activeDropdownId.value = dropdownId;
    }
};

const isDropdownOpen = (dropdownId: number): boolean => {
    return activeDropdownId.value === dropdownId;
};

const closeDropdowns = (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown-container')) {
        activeDropdownId.value = null;
    }
};

const selectOption = (dropdownId: number, option: { id: number; name: string }) => {
    const exists = selectedCategories.value.find(
        (item) => item.dropdownId === dropdownId && item.option.id === option.id
    );

    if (!exists) {
        selectedCategories.value.push({ dropdownId, option });
        updateSelections();
    }
    activeDropdownId.value = null;
};

const removeElement = (dropdownId: number, optionId: number) => {
    selectedCategories.value = selectedCategories.value.filter(
        (item) => !(item.dropdownId === dropdownId && item.option.id === optionId)
    );
    updateSelections();
};

const updateSelections = () => {
    const groupedSelections: Record<number, number[]> = {};

    // Group selected categories by dropdownId
    selectedCategories.value.forEach((item) => {
        if (!groupedSelections[item.dropdownId]) {
            groupedSelections[item.dropdownId] = [];
        }
        groupedSelections[item.dropdownId].push(item.option.id);
    });

    const data = Object.values(groupedSelections);

    if (data.some((arr) => arr.length > 0)) {
        const categoryCombinations = combinationCategories(data);
        console.log(categoryCombinations)
        treeSpeciesStore.selectCombinationCategories(categoryCombinations);
    } else {
        treeSpeciesStore.selectCombinationCategories({});
    }
};

const combinationCategories = (
    selectedCats: number[][] = [],
    index = 0,
    arrPrev: Set<number> = new Set(),
    arrRes: Set<number>[] = []
) => {
    const filteredSelectedCats = selectedCats.filter((arr) => arr.length > 0);
    if (filteredSelectedCats.length > index) {
        for (let i = 0; i < filteredSelectedCats[index].length; i++) {
            const arrCom = new Set([...arrPrev, filteredSelectedCats[index][i]]);

            if (index + 1 === filteredSelectedCats.length) {
                arrRes.push(arrCom);
            }
            combinationCategories(filteredSelectedCats, index + 1, arrCom, arrRes);
        }
    }

    return arrRes.map((s) => Array.from(s));
};

onMounted(() => {
    document.addEventListener('click', closeDropdowns);
});

onUnmounted(() => {
    document.removeEventListener('click', closeDropdowns);
});
</script>

<template>
    <div class="filter">
        <div>
            <svg
                width="26"
                height="24"
                viewBox="0 0 26 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M1.4375 12H16.8812M22.3325 12H24.5625M22.3325 12C22.3325 11.2773 22.0454 10.5842 21.5344 10.0731C21.0233 9.56208 20.3302 9.27499 19.6075 9.27499C18.8848 9.27499 18.1917 9.56208 17.6806 10.0731C17.1696 10.5842 16.8825 11.2773 16.8825 12C16.8825 12.7227 17.1696 13.4158 17.6806 13.9269C18.1917 14.4379 18.8848 14.725 19.6075 14.725C20.3302 14.725 21.0233 14.4379 21.5344 13.9269C22.0454 13.4158 22.3325 12.7227 22.3325 12ZM1.4375 20.2587H8.6225M8.6225 20.2587C8.6225 20.9816 8.91029 21.6755 9.42144 22.1867C9.93259 22.6978 10.6259 22.985 11.3487 22.985C12.0715 22.985 12.7646 22.6966 13.2756 22.1856C13.7867 21.6746 14.0737 20.9815 14.0737 20.2587M8.6225 20.2587C8.6225 19.5359 8.91029 18.8432 9.42144 18.3321C9.93259 17.8209 10.6259 17.5337 11.3487 17.5337C12.0715 17.5337 12.7646 17.8208 13.2756 18.3319C13.7867 18.8429 14.0737 19.536 14.0737 20.2587M14.0737 20.2587H24.5625M1.4375 3.74124H5.31875M10.77 3.74124H24.5625M10.77 3.74124C10.77 3.01852 10.4829 2.32541 9.97186 1.81437C9.46083 1.30333 8.76771 1.01624 8.045 1.01624C7.68715 1.01624 7.3328 1.08672 7.00218 1.22366C6.67157 1.36061 6.37117 1.56133 6.11813 1.81437C5.86509 2.06741 5.66437 2.36781 5.52742 2.69842C5.39048 3.02904 5.32 3.38338 5.32 3.74124C5.32 4.09909 5.39048 4.45344 5.52742 4.78405C5.66437 5.11466 5.86509 5.41506 6.11813 5.6681C6.37117 5.92114 6.67157 6.12186 7.00218 6.25881C7.3328 6.39575 7.68715 6.46624 8.045 6.46624C8.76771 6.46624 9.46083 6.17914 9.97186 5.6681C10.4829 5.15706 10.77 4.46395 10.77 3.74124Z"
                    stroke="#1E453A"
                    stroke-width="1.5"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                />
            </svg>
        </div>
        <div
            v-for="dropdown in treeSpeciesStore.nestedCategories"
            :key="dropdown.id"
            class="dropdown-container"
            @click.stop
        >
            <div class="d-flex align-items-center gap-2">
                <div
                    class="dropdown"
                    @click="toggleDropdown(dropdown.id)"
                >
                    <div class="dropdown-title">{{ dropdown.name }}</div>
                    <div
                        class="arrow"
                        :class="{ 'active': isDropdownOpen(dropdown.id) }"
                    >
                        <svg
                            width="24"
                            height="12"
                            viewBox="0 0 24 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M6.58023 2.45199L5.52024 3.51299L11.2972 9.29199C11.3898 9.38514 11.4999 9.45907 11.6211 9.50952C11.7424 9.55997 11.8724 9.58594 12.0037 9.58594C12.1351 9.58594 12.2651 9.55997 12.3863 9.50952C12.5076 9.45907 12.6177 9.38514 12.7102 9.29199L18.4902 3.51299L17.4302 2.45299L12.0052 7.87699L6.58023 2.45199Z"
                                fill="#1E453A"
                            />
                        </svg>
                    </div>
                </div>

                <div class="selectedItems">
                    <div
                        v-for="item in selectedCategories.filter(selected => selected.dropdownId === dropdown.id)"
                        :key="`selected-${dropdown.id}-${item.option.id}`"
                        class="element"
                    >
                        {{ item.option.name }}
                        <div @click="removeElement(dropdown.id, item.option.id)">
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M3.27047 3.3728L3.31607 3.3168C3.38235 3.25066 3.46974 3.20987 3.56301 3.20154C3.65627 3.19321 3.74951 3.21786 3.82647 3.2712L3.88247 3.3168L7.99927 7.4344L12.1161 3.3168C12.1824 3.25066 12.2697 3.20987 12.363 3.20154C12.4563 3.19321 12.5495 3.21786 12.6265 3.2712L12.6825 3.3168C12.7486 3.38309 12.7894 3.47047 12.7977 3.56374C12.8061 3.65701 12.7814 3.75024 12.7281 3.8272L12.6825 3.8832L8.56487 8L12.6825 12.1168C12.7486 12.1831 12.7894 12.2705 12.7977 12.3637C12.8061 12.457 12.7814 12.5502 12.7281 12.6272L12.6825 12.6832C12.6162 12.7493 12.5288 12.7901 12.4355 12.7985C12.3423 12.8068 12.249 12.7821 12.1721 12.7288L12.1161 12.6832L7.99927 8.5656L3.88247 12.6832C3.81618 12.7493 3.7288 12.7901 3.63553 12.7985C3.54226 12.8068 3.44903 12.7821 3.37207 12.7288L3.31607 12.6832C3.24993 12.6169 3.20914 12.5295 3.20081 12.4363C3.19247 12.343 3.21713 12.2498 3.27047 12.1728L3.31607 12.1168L7.43367 8L3.31607 3.8832C3.24993 3.81692 3.20914 3.72953 3.20081 3.63626C3.19247 3.54299 3.21713 3.44976 3.27047 3.3728Z"
                                    fill="#0F221D"
                                />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div
                class="drop-details"
                v-if="isDropdownOpen(dropdown.id)"
            >
                <div
                    v-for="option in dropdown.children"
                    :key="`${dropdown.id}-${option.id}`"
                    class="element"
                    @click="selectOption(dropdown.id, option)"
                >
                    {{ option.name }}
                </div>
            </div>
        </div>
    </div>
</template>
<style lang="scss">
@import '@scss/bootstrap';




.filter {
    display: flex;
    align-items: center;
    gap: 15px;
    flex-wrap: wrap;

    .dropdown-container {
        position: relative;
    }

    .dropdown {
        text-transform: capitalize;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 7px 15px;
        background-color: $lightGreen2;
        border-radius: 24px;
        border: 1px solid;
        box-shadow: rgba(0, 0, 0, 0.1) 0px 5px 15px;
        cursor: pointer;

        &-title {
            font-size: 18px;
            font-weight: 400;
            color: $primary;
        }
    }

    .arrow {
        transition: transform 0.3s ease;

        &.active {
            transform: rotate(180deg);
        }
    }

    .drop-details {
        min-width: 150px;
        position: absolute;
        border-radius: 20px;
        color: $primary;
        padding: 16px;
        box-shadow: rgba(0, 0, 0, 0.1) 0px 5px 15px;
        background-color: $lightGreen2;
        margin: 10px 0;
        z-index: 10;
        overflow-y: auto;
        max-height: 250px;

        .element {
            text-transform: capitalize;
            padding: 10px 0;
            font-size: 1rem;
            border-bottom: 1px solid $lightGreen;
            cursor: pointer;

            &:hover {
                opacity: 0.8;
            }

            &:last-child {
                border-bottom: none;
            }
        }
    }

    .selectedItems {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;

        .element {
            display: flex;
            flex-direction: row;
            align-items: center;
            gap: 10px;
            padding: 0px 15px;
            background-color: $lightGreen;
            border-radius: 24px;
            border: 1px solid $primary;
            box-shadow: rgba(0, 0, 0, 0.1) 0px 5px 15px;
            cursor: pointer;
            font-size: 1rem;
            text-transform: capitalize;

            div {
                cursor: pointer;
                font-weight: bold;

                &:hover {
                    opacity: 0.7;
                }
            }
        }
    }
}
</style>
