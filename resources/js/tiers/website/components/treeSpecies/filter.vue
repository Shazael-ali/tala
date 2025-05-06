<script setup lang="ts">
import { usetreeSpeciesStore } from '@apps/website/store/treeSpercies';
import { ref, onMounted, onUnmounted } from 'vue';


const treeSpeciesStore = usetreeSpeciesStore();

console.log('testing the API ', treeSpeciesStore.treeSpecies);

interface DropdownOption {
    id: string;
    text: string;
}


interface DropdownItem {
    id: string;
    title: string;
    options: DropdownOption[];
}

interface SelectedOption {
    dropdownId: string;
    option: DropdownOption;
}

const dropdowns = ref<DropdownItem[]>([
    {
        id: 'type',
        title: 'Type',
        options: [
            { id: '1', text: 'Element 1' },
            { id: '2', text: 'Element 2' },
            { id: '3', text: 'Element 3' }
        ]
    },
    {
        id: 'color',
        title: 'Color',
        options: [
            { id: '1', text: 'Red' },
            { id: '2', text: 'Green' },
            { id: '3', text: 'Blue' },
            { id: '4', text: 'Yellow' }
        ]
    },
    {
        id: 'size',
        title: 'Size',
        options: [
            { id: '1', text: 'Small' },
            { id: '2', text: 'Medium' },
            { id: '3', text: 'Large' }
        ]
    }
]);

// Centralized selected options
const selectedOptions = ref<SelectedOption[]>([]);

const activeDropdownId = ref<string | null>(null);

const toggleDropdown = (dropdownId: string) => {
    if (activeDropdownId.value === dropdownId) {
        activeDropdownId.value = null;
    } else {
        activeDropdownId.value = dropdownId;
    }
};

const isDropdownOpen = (dropdownId: string): boolean => {
    return activeDropdownId.value === dropdownId;
};

const closeDropdowns = (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown-container')) {
        activeDropdownId.value = null;
    }
};

// Get selected options for a specific dropdown
const getSelectedOptionsForDropdown = (dropdownId: string) => {
    return selectedOptions.value.filter(item => item.dropdownId === dropdownId);
};

const selectOption = (dropdownId: string, option: DropdownOption) => {
    // Check if option is already selected
    const exists = selectedOptions.value.some(
        item => item.dropdownId === dropdownId && item.option.id === option.id
    );

    if (!exists) {
        // Add option if not already selected
        selectedOptions.value.push({
            dropdownId,
            option
        });
    }

    console.log(`Selected ${option.text} from ${dropdownId}`);
    activeDropdownId.value = null;
};

const removeElement = (dropdownId: string, optionId: string) => {
    selectedOptions.value = selectedOptions.value.filter(
        item => !(item.dropdownId === dropdownId && item.option.id === optionId)
    );

    console.log(`Removed option ${optionId} from ${dropdownId}`);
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
        <!-- Filter icon -->
        <div>
            <svg
                width="30"
                height="30"
                viewBox="0 0 30 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M3.4375 15H18.8812M24.3325 15H26.5625M24.3325 15C24.3325 14.2773 24.0454 13.5842 23.5344 13.0731C23.0233 12.5621 22.3302 12.275 21.6075 12.275C20.8848 12.275 20.1917 12.5621 19.6806 13.0731C19.1696 13.5842 18.8825 14.2773 18.8825 15C18.8825 15.7227 19.1696 16.4158 19.6806 16.9269C20.1917 17.4379 20.8848 17.725 21.6075 17.725C22.3302 17.725 23.0233 17.4379 23.5344 16.9269C24.0454 16.4158 24.3325 15.7227 24.3325 15ZM3.4375 23.2587H10.6225M10.6225 23.2587C10.6225 23.9816 10.9103 24.6755 11.4214 25.1867C11.9326 25.6978 12.6259 25.985 13.3487 25.985C14.0715 25.985 14.7646 25.6966 15.2756 25.1856C15.7867 24.6746 16.0737 23.9815 16.0737 23.2587M10.6225 23.2587C10.6225 22.5359 10.9103 21.8432 11.4214 21.3321C11.9326 20.8209 12.6259 20.5337 13.3487 20.5337C14.0715 20.5337 14.7646 20.8208 15.2756 21.3319C15.7867 21.8429 16.0737 22.536 16.0737 23.2587M16.0737 23.2587H26.5625M3.4375 6.74124H7.31875M12.77 6.74124H26.5625M12.77 6.74124C12.77 6.01852 12.4829 5.32541 11.9719 4.81437C11.4608 4.30333 10.7677 4.01624 10.045 4.01624C9.68715 4.01624 9.3328 4.08672 9.00218 4.22366C8.67157 4.36061 8.37117 4.56133 8.11813 4.81437C7.86509 5.06741 7.66437 5.36781 7.52742 5.69842C7.39048 6.02904 7.32 6.38338 7.32 6.74124C7.32 7.09909 7.39048 7.45344 7.52742 7.78405C7.66437 8.11466 7.86509 8.41506 8.11813 8.6681C8.37117 8.92114 8.67157 9.12186 9.00218 9.25881C9.3328 9.39575 9.68715 9.46624 10.045 9.46624C10.7677 9.46624 11.4608 9.17914 11.9719 8.6681C12.4829 8.15706 12.77 7.46395 12.77 6.74124Z"
                    stroke="#1E453A"
                    stroke-width="1.5"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                />
            </svg>
        </div>

        <div
            v-for="dropdown in dropdowns"
            :key="dropdown.id"
            class="dropdown-container"
            @click.stop
        >
            <div class="d-flex align-items-center gap-2">
                <div
                    class="dropdown"
                    @click="toggleDropdown(dropdown.id)"
                >
                    <div class="dropdown-title">{{ dropdown.title }}</div>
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
                            <g clip-path="url(#clip0_346_1502)">
                                <path
                                    d="M6.58023 2.45199L5.52024 3.51299L11.2972 9.29199C11.3898 9.38514 11.4999 9.45907 11.6211 9.50952C11.7424 9.55997 11.8724 9.58594 12.0037 9.58594C12.1351 9.58594 12.2651 9.55997 12.3863 9.50952C12.5076 9.45907 12.6177 9.38514 12.7102 9.29199L18.4902 3.51299L17.4302 2.45299L12.0052 7.87699L6.58023 2.45199Z"
                                    fill="#1E453A"
                                />
                            </g>
                            <defs>
                                <clipPath id="clip0_346_1502">
                                    <rect
                                        width="12"
                                        height="24"
                                        fill="white"
                                        transform="matrix(0 1 1 0 0 0)"
                                    />
                                </clipPath>
                            </defs>
                        </svg>
                    </div>
                </div>

                <div class="selectedItems">
                    <div
                        v-for="item in getSelectedOptionsForDropdown(dropdown.id)"
                        :key="`selected-${dropdown.id}-${item.option.id}`"
                        class="element"
                    >
                        {{ item.option.text }}
                        <div @click="removeElement(dropdown.id, item.option.id)">X</div>
                    </div>
                </div>
            </div>

            <div
                class="drop-details"
                v-if="isDropdownOpen(dropdown.id)"
            >
                <div
                    v-for="option in dropdown.options"
                    :key="`${dropdown.id}-${option.id}`"
                    class="element"
                    @click="selectOption(dropdown.id, option)"
                >
                    {{ option.text }}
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
    //width: 70%;
    flex-wrap: wrap;

    .dropdown-container {
        position: relative;
    }

    .dropdown {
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

        .element {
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
            padding: 3px 15px;
            background-color: $lightGreen;
            border-radius: 24px;
            border: 1px solid $primary;
            box-shadow: rgba(0, 0, 0, 0.1) 0px 5px 15px;
            cursor: pointer;
            font-size: 1rem;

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
