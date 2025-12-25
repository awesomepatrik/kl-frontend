<template>
    <div class="content-container bg-white gap-4 min-h-[calc(100vh-120px)]">
        <div class="flex flex-col gap-4 lg:flex-row w-full lg:justify-between lg:items-center">
            <h2 class="header-title">コミュニティイベント</h2>
            <ButtonInnerBlue v-if="role === 'admin'" to="admin_add_event" add-class="h-[40px] px-10">Add Event</ButtonInnerBlue>
        </div>
        
        <div class="flex flex-col lg:flex-row w-full gap-4">
            <div class="flex items-center bg-control-blue rounded-lg border border-default-border w-full">
                <input @keyup.enter="searchChange" v-model="form.search" type="text" placeholder="イベントを探す" class="p-3 bg-control-blue rounded-lg border-none w-full text-[13px] font-[400] h-[40px] focus:outline-none"/>
                <svg class="mr-2" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6.72724 1C5.5945 1 4.4872 1.3359 3.54536 1.96521C2.60352 2.59453 1.86944 3.489 1.43596 4.53552C1.00248 5.58204 0.889063 6.73359 1.11005 7.84457C1.33104 8.95554 1.8765 9.97604 2.67747 10.777C3.47844 11.578 4.49894 12.1234 5.60991 12.3444C6.72089 12.5654 7.87245 12.452 8.91896 12.0185C9.96548 11.585 10.86 10.851 11.4893 9.90912C12.1186 8.96728 12.4545 7.85998 12.4545 6.72724C12.4544 5.20831 11.8509 3.75162 10.7769 2.67758C9.70286 1.60353 8.24617 1.0001 6.72724 1Z" stroke="#6A7996" stroke-miterlimit="10"/>
                    <path d="M11.0002 11L15 14.9998" stroke="#6A7996" stroke-miterlimit="10" stroke-linecap="round"/>
                </svg>
            </div>
            
            <DropDown
                v-model="form.type"
                @onChange="typeChange"
                :options="typeOptions"
                placeholder="形式で探す"
                wrapper-class="w-full" 
                input-class="h-[40px]"
                id="ddlType"
            />
            <DropDown
                v-model="form.category"
                @onChange="categoryChange"
                :options="categoryOptions"
                placeholder="カテゴリで探す"
                wrapper-class="w-full" 
                input-class="h-[40px]"
                id="ddlCategory"
            />
            <!-- <DropDown
                v-model="form.location"
                @onChange="cityChange"
                :options="cityOptions"
                placeholder="Any City" 
                wrapper-class="w-full" 
                input-class="h-[40px]"
                id="ddlCity"
            /> -->
            <DropDown
                v-model="form.is_link"
                @onChange="isLinkChange"
                :options="isLinkOptions"
                placeholder="開催場所"
                wrapper-class="w-full"
                input-class="h-[40px]"
                id="ddlCity"
            />
            <DatePicker
                v-model="form.event_date"
                @onChange="dateChange"
                placeholder="開催日"
                wrapper-class="w-full" 
                input-class="h-[40px]"
                id="dtEvent"
            />
        </div>
        
        <div v-if="showSpinner" class="flex justify-center items-center w-full h-[400px]">
            <Spinner spinner-color="#1F70D2"/>
        </div>

        <div v-else-if="!showSpinner && events.length === 0" class="flex justify-center items-center w-full h-[400px] control-label-bold">
            - No results found -
        </div>

        <div v-else class="flex flex-col gap-8">
            <div v-for="item in events" :key="item.id" class="flex flex-col gap-5">

                <!-- Month -->
                <div class="flex w-full gap-4 justify-start">
                    <label class="control-label-bold lg:whitespace-nowrap text-center lg:w-[60px]">{{ item.month }}</label>
                    <div class="border-b border-gray-300 w-full h-[10px]"></div>
                </div>

                <div 
                    v-for="data in item.data" :key="data.id" 
                    class="flex lg:flex-row flex-col w-full h-full gap-4 lg:gap-6 group hover:bg-control-blue hover:shadow-lg p-2 cursor-pointer"
                    @click="goToDetails(data)"
                >
                    <!--Date-->
                    <div class="flex items-center justify-between">
                        <div class="flex lg:w-[60px] flex-col items-start lg:items-center h-full">
                            <span class="control-label group-hover:text-btn-blue">{{ moment(data.date).format('ddd') }}</span>
                            <span class="text-[13px] md:text-[20px] font-[600] group-hover:text-btn-blue">{{ moment(data.date).format('DD') }}</span>
                        </div>

                        <!-- Mobile bookmark -->
                        <svg v-if="role === 'student'" @click.stop="checkBookmark(data)" class="cursor-pointer flex lg:hidden" :class="data.bookmarked ? 'text-btn-blue' : 'text-white'" width="18" height="17" viewBox="0 0 18 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.47553 1.08156L10.7696 5.06434C10.9704 5.68237 11.5464 6.10081 12.1962 6.10081H16.3839C16.8683 6.10081 17.0697 6.72062 16.6778 7.00532L13.2899 9.46681C12.7641 9.84878 12.5442 10.5258 12.745 11.1439L14.0391 15.1266C14.1887 15.5873 13.6615 15.9704 13.2696 15.6857L9.88168 13.2242C9.35595 12.8422 8.64405 12.8422 8.11832 13.2242L4.73037 15.6857C4.33851 15.9704 3.81127 15.5873 3.96095 15.1266L5.25503 11.1439C5.45584 10.5258 5.23585 9.84878 4.71012 9.46681L1.32217 7.00532C0.930313 6.72062 1.1317 6.10081 1.61606 6.10081H5.8038C6.45364 6.10081 7.02958 5.68237 7.23039 5.06434L8.52447 1.08156C8.67415 0.620905 9.32585 0.620901 9.47553 1.08156Z" stroke="#1F70D2"/>
                        </svg>
                        <!-- End -->

                        <!--Mobile admin controls-->
                        <div v-if="role === 'admin'" class="flex gap-2 flex lg:hidden">

                            <template v-if="moment(data.start).tz('Asia/Manila') <= moment(new Date()).tz('Asia/Manila')">
                                <button type="button" class="w-full px-4 lg:w-[200px] h-[40px] bg-gray-300 rounded-lg control-label-bold">Reservation closed</button>
                            </template>
                            
                            <template v-else>
                                <ButtonInnerBlue v-if="!data.published"
                                    @click.stop="publishEvent(data)" 
                                    :show-spinner="data.onProcessPublish" 
                                    add-class="px-4 lg:w-[200px] h-[40px]"
                                >
                                    Publish Event
                                </ButtonInnerBlue>

                                <div v-if="(moment(data.start).tz('Asia/Manila') >= moment(new Date()).tz('Asia/Manila')) && data.published" @click.stop="router.push({name: role + '_edit_event', params: { uuid: data.uuid } })" class="flex w-[40px] h-[40px] justify-center items-center rounded-lg bg-control-blue shadow-md border hover:border-btn-blue">
                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9.89132 2.67383L1.07858 11.4872C1.03424 11.5317 1.00223 11.5878 0.986982 11.6482L0.0101745 15.5689C-0.0190447 15.6869 0.0156372 15.8124 0.10177 15.8985C0.166941 15.9637 0.255742 15.9998 0.346575 15.9998C0.374397 15.9998 0.402854 15.9964 0.430549 15.9894L4.35125 15.0124C4.41235 14.9972 4.46787 14.9653 4.51221 14.921L13.3257 6.10822L9.89132 2.67383Z" fill="#1F70D2"/>
                                        <path d="M15.5091 1.4725L14.5281 0.491501C13.8724 -0.164151 12.7297 -0.163516 12.0748 0.491501L10.8732 1.69317L14.3074 5.12743L15.5091 3.92576C15.8366 3.59838 16.017 3.16264 16.017 2.6992C16.017 2.23576 15.8366 1.80001 15.5091 1.4725Z" fill="#1F70D2"/>
                                    </svg>
                                </div>

                                <div v-if="(moment(data.start).tz('Asia/Manila') >= moment(new Date()).tz('Asia/Manila')) && data.attendees_count === 0 && data.published" @click.stop="openDeleteModal(data)" class="flex w-[40px] h-[40px] justify-center items-center rounded-lg bg-control-blue shadow-md border hover:border-btn-blue" >
                                    <svg width="17" height="18" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 4.2002H2.6H15.4" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M13.8 4.2V15.4C13.8 15.8243 13.6314 16.2313 13.3313 16.5314C13.0313 16.8314 12.6243 17 12.2 17H4.19998C3.77563 17 3.36866 16.8314 3.0686 16.5314C2.76855 16.2313 2.59998 15.8243 2.59998 15.4V4.2M4.99998 4.2V2.6C4.99998 2.17565 5.16855 1.76869 5.46861 1.46863C5.76866 1.16857 6.17563 1 6.59998 1H9.79998C10.2243 1 10.6313 1.16857 10.9313 1.46863C11.2314 1.76869 11.4 2.17565 11.4 2.6V4.2" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M6.59998 8.2002V13.0002" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M9.79999 8.2002V13.0002" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </div>
                            </template>
                        </div>
                        <!-- End -->
                    </div>

                    <!--Details and image-->
                    <div class="flex flex-col lg:flex-row w-full gap-4 ">
                        <!--Details-->
                        <div class="flex flex-col gap-1 w-full">
                            <div class="flex w-full lg:items-center justify-between gap-2">
                                <div class="flex flex-col lg:flex-row gap-2">
                                    <div class="flex gap-1">
                                        <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12.2 2.3999H2.4C1.6268 2.3999 1 3.0267 1 3.7999V13.5999C1 14.3731 1.6268 14.9999 2.4 14.9999H12.2C12.9732 14.9999 13.6 14.3731 13.6 13.5999V3.7999C13.6 3.0267 12.9732 2.3999 12.2 2.3999Z" stroke="#F59E0B" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M10.1 1V3.8" stroke="#F59E0B" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M4.5 1V3.8" stroke="#F59E0B" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M1 6.6001H13.6" stroke="#F59E0B" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <span class="control-label group-hover:text-btn-blue">{{ moment(data.date).format('MMM DD') }}, {{ data.time }}</span>
                                    </div>
                                    
                                    <div v-if="data.location" class="flex gap-1">
                                        <svg width="16" height="16" viewBox="0 0 12 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6.19257 1C3.32584 1 1 3.21369 1 5.94015C1 9.07732 4.46171 14.0488 5.73281 15.766C5.78557 15.8385 5.85472 15.8975 5.93462 15.9381C6.01453 15.9788 6.10291 16 6.19257 16C6.28222 16 6.37061 15.9788 6.45051 15.9381C6.53041 15.8975 6.59956 15.8385 6.65232 15.766C7.92342 14.0496 11.3851 9.07985 11.3851 5.94015C11.3851 3.21369 9.05929 1 6.19257 1Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M6.19265 7.92362C7.14857 7.92362 7.9235 7.14869 7.9235 6.19277C7.9235 5.23684 7.14857 4.46191 6.19265 4.46191C5.23672 4.46191 4.46179 5.23684 4.46179 6.19277C4.46179 7.14869 5.23672 7.92362 6.19265 7.92362Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <span class="font-[400] text-[11px] md:text-[13px] text-btn-blue group-hover:text-btn-blue">{{ data.location }}</span>
                                    </div>
                                </div>

                                <div class="flex gap-1 items-center">
                                    <template v-if="data.link">
                                        <svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M16.7144 2.42822L11.7144 5.99965L16.7144 9.57108V2.42822Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M10.2857 1H2.42857C1.63959 1 1 1.63959 1 2.42857V9.57143C1 10.3604 1.63959 11 2.42857 11H10.2857C11.0747 11 11.7143 10.3604 11.7143 9.57143V2.42857C11.7143 1.63959 11.0747 1 10.2857 1Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <span class="control-label group-hover:text-btn-blue">Online</span>
                                        
                                    </template>
                                    
                                    <template v-else>
                                        <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M11.2849 13.0614V11.7281C11.2849 11.0209 11.004 10.3426 10.5039 9.84255C10.0038 9.34247 9.32556 9.06152 8.61833 9.06152H3.28513C2.5779 9.06152 1.89964 9.34247 1.39956 9.84255C0.899475 10.3426 0.61853 11.0209 0.61853 11.7281V13.0614" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M5.95169 6.39423C7.42442 6.39423 8.61829 5.20036 8.61829 3.72763C8.61829 2.25491 7.42442 1.06104 5.95169 1.06104C4.47897 1.06104 3.2851 2.25491 3.2851 3.72763C3.2851 5.20036 4.47897 6.39423 5.95169 6.39423Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M15.2849 13.0612V11.7279C15.2844 11.1371 15.0878 10.5631 14.7258 10.0961C14.3638 9.62918 13.857 9.29566 13.2849 9.14795" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M10.6183 1.14746C11.1919 1.29432 11.7003 1.62792 12.0634 2.09564C12.4265 2.56337 12.6235 3.13863 12.6235 3.73073C12.6235 4.32283 12.4265 4.89809 12.0634 5.36582C11.7003 5.83354 11.1919 6.16714 10.6183 6.314" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <span class="control-label group-hover:text-btn-blue">In-Person</span>
                                    </template>
                                </div>
                            </div>

                            <div class="flex flex-col w-full gap-2 mb-2">
                                <div class="flex w-full lg:w-auto justify-between lg:justify-start gap-4 items-center">
                                    <a class="header-title cursor-pointer group-hover:text-btn-blue">{{ data.title }}</a>
                                    <div v-if="role === 'admin'" class="p-1 rounded-lg shadow-lg bg-gray-200 text-[11px] md:text-[13px]" :class="data.published ? 'text-btn-blue' : 'text-black'">
                                        {{ data.published ? 'Published' : 'Draft' }}
                                    </div>
                                </div>
                                <div class="text-[11px] md:text-[13px] font-[400] text-gray-400 group-hover:text-btn-blue max-h-16 truncate overflow-hidden whitespace-pre-wrap" v-html="data.description"></div>
                            </div>

                            <div class="flex flex-col lg:flex-row gap-2">
                                
                                <!-- Desktop admin controls -->
                                <div v-if="role === 'admin'" class="flex gap-2 hidden lg:flex">
                                    <template v-if="moment(data.start).tz('Asia/Manila') <= moment(new Date()).tz('Asia/Manila')">
                                        <button  type="button" class="w-full lg:w-[200px] h-[40px] bg-gray-300 rounded-lg control-label-bold">Reservation closed</button>
                                    </template>
                                    
                                    <template v-else>
                                        <ButtonInnerBlue v-if="!data.published"
                                            @click.stop="publishEvent(data)" 
                                            :show-spinner="data.onProcessPublish" 
                                            add-class="w-full lg:w-[200px] h-[40px]"
                                        >
                                            Publish Event
                                        </ButtonInnerBlue>

                                        <div v-if="(moment(data.start).tz('Asia/Manila') >= moment(new Date()).tz('Asia/Manila')) && data.published" @click.stop="router.push({name: role + '_edit_event', params: { uuid: data.uuid } })" class="flex w-[40px] h-[40px] justify-center items-center rounded-lg bg-control-blue shadow-md border hover:border-btn-blue">
                                            <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M9.89132 2.67383L1.07858 11.4872C1.03424 11.5317 1.00223 11.5878 0.986982 11.6482L0.0101745 15.5689C-0.0190447 15.6869 0.0156372 15.8124 0.10177 15.8985C0.166941 15.9637 0.255742 15.9998 0.346575 15.9998C0.374397 15.9998 0.402854 15.9964 0.430549 15.9894L4.35125 15.0124C4.41235 14.9972 4.46787 14.9653 4.51221 14.921L13.3257 6.10822L9.89132 2.67383Z" fill="#1F70D2"/>
                                                <path d="M15.5091 1.4725L14.5281 0.491501C13.8724 -0.164151 12.7297 -0.163516 12.0748 0.491501L10.8732 1.69317L14.3074 5.12743L15.5091 3.92576C15.8366 3.59838 16.017 3.16264 16.017 2.6992C16.017 2.23576 15.8366 1.80001 15.5091 1.4725Z" fill="#1F70D2"/>
                                            </svg>
                                        </div>

                                        <div v-if="(moment(data.start).tz('Asia/Manila') >= moment(new Date()).tz('Asia/Manila')) && data.attendees_count === 0 && data.published" @click.stop="openDeleteModal(data)" class="flex w-[40px] h-[40px] justify-center items-center rounded-lg bg-control-blue shadow-md border hover:border-btn-blue" >
                                            <svg width="17" height="18" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 4.2002H2.6H15.4" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M13.8 4.2V15.4C13.8 15.8243 13.6314 16.2313 13.3313 16.5314C13.0313 16.8314 12.6243 17 12.2 17H4.19998C3.77563 17 3.36866 16.8314 3.0686 16.5314C2.76855 16.2313 2.59998 15.8243 2.59998 15.4V4.2M4.99998 4.2V2.6C4.99998 2.17565 5.16855 1.76869 5.46861 1.46863C5.76866 1.16857 6.17563 1 6.59998 1H9.79998C10.2243 1 10.6313 1.16857 10.9313 1.46863C11.2314 1.76869 11.4 2.17565 11.4 2.6V4.2" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M6.59998 8.2002V13.0002" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M9.79999 8.2002V13.0002" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                            </svg>
                                        </div>
                                    </template>
                                </div>
                                <!-- End -->
                                
                                <!-- Desktop student conrols -->
                                <div class="hidden lg:flex" v-else>
                                    <button v-if="moment(data.start).tz('Asia/Manila') <= moment(new Date()).tz('Asia/Manila')" type="button" class="w-full lg:w-[200px] h-[40px] bg-gray-300 rounded-lg control-label-bold relative">
                                        Reservation closed
                                    </button>
                                    <ButtonOuterRed v-else-if="data.reserved" add-class="w-full lg:w-[200px] h-[40px] relative">
                                        Cancel Reservation
                                    </ButtonOuterRed>
                                    <ButtonInnerBlue v-else add-class="w-full lg:w-[200px] h-[40px] relative">
                                        <img v-if="!data.can_join" src="../../../assets/lock1.png"  class="w-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
                                        Reserve a seat
                                    </ButtonInnerBlue>
                                </div>
                                <!-- End -->
                               
                                <!-- Desktop attendees and organizer -->
                                <div class="hidden lg:flex w-full justify-between items-center">
                                    <div class="flex flex-col lg:flex-row gap-1">
                                        <span class="text-[11px] font-[400] text-gray-400">{{ data.attendees_count }} attendees •</span>
                                        <span class="text-[11px] font-[400] text-green-400">{{ data.available }} spots left</span>
                                    </div>
                                    
                                    <div class="flex gap-4 items-center">
                                        <div v-if="data.organizer.user" class="flex items-center gap-2">
                                            <Avatar
                                                v-model="data.organizer.user"
                                                :size="35"
                                            />
                                            <!-- <div v-if="data.organizer.user.avatar && data.organizer.user.avatar != null" class="flex justify-center items-center rounded-full bg-purple-500 w-9 h-9 text-white" v-html="data.organizer.user.avatar"></div>
                                            <div v-else class="flex justify-center items-center rounded-full bg-purple-500 w-8 h-8 text-white text-[13px] uppercase">
                                                {{ data.organizer.user.name_en.substring(0,2) }}
                                            </div> -->
                                            <!-- <div class="flex justify-center items-center rounded-full bg-purple-500 w-8 h-8 text-white text-[13px] uppercase">{{ data.organizer.user.name_en.substring(0,2) }}</div> -->
                                            <div class="flex flex-col">
                                                <span class="control-label">{{ data.organizer.user.name_en }}</span>
                                                <span class="text-gray-600 text-[11px]">{{ data.organizer.role }}</span>
                                            </div>
                                        </div>

                                        <svg v-if="role === 'student'" @click.stop="checkBookmark(data)" class="cursor-pointer" :class="data.bookmarked ? 'text-btn-blue' : 'text-white'" width="18" height="17" viewBox="0 0 18 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M9.47553 1.08156L10.7696 5.06434C10.9704 5.68237 11.5464 6.10081 12.1962 6.10081H16.3839C16.8683 6.10081 17.0697 6.72062 16.6778 7.00532L13.2899 9.46681C12.7641 9.84878 12.5442 10.5258 12.745 11.1439L14.0391 15.1266C14.1887 15.5873 13.6615 15.9704 13.2696 15.6857L9.88168 13.2242C9.35595 12.8422 8.64405 12.8422 8.11832 13.2242L4.73037 15.6857C4.33851 15.9704 3.81127 15.5873 3.96095 15.1266L5.25503 11.1439C5.45584 10.5258 5.23585 9.84878 4.71012 9.46681L1.32217 7.00532C0.930313 6.72062 1.1317 6.10081 1.61606 6.10081H5.8038C6.45364 6.10081 7.02958 5.68237 7.23039 5.06434L8.52447 1.08156C8.67415 0.620905 9.32585 0.620901 9.47553 1.08156Z" stroke="#1F70D2"/>
                                        </svg>
                                    </div>                                    
                                </div>
                                <!-- End -->
                            </div>
                        </div>

                        <!-- Image -->
                        <img v-if="data.image" :src="data.image" class="rounded-lg object-fill lg:object-contain h-[200px] lg:h-[135px] w-full lg:w-[300px]"/>
                        <div v-else class="flex w-full justify-center items-center lg:w-[300px] h-[200px] lg:h-full rounded-lg bg-gray-200">
                            <EventDefaultThumbnail :type="data.category"/>
                        </div>
                        <!-- End -->
                        
                        <!-- Desktop attendees and organizer -->
                        <div class="flex lg:hidden w-full justify-between items-center">
                            <div class="flex flex-col lg:flex-row gap-1">
                                <span class="text-[11px] font-[400] text-gray-400">{{ data.attendees_count }} attendees •</span>
                                <span class="text-[11px] font-[400] text-green-400">{{ data.available }} spots left</span>
                            </div>
                            
                            <div class="flex gap-4 items-center">
                                <div v-if="data.organizer.user" class="flex items-center gap-2">
                                    
                                    <div class="flex flex-col">
                                        <span class="control-label text-right">{{ data.organizer.user.name_en }}</span>
                                        <span class="text-gray-600 text-[11px] text-right">{{ data.organizer.role }}</span>
                                    </div>
                                    <div class="flex justify-center items-center rounded-full bg-purple-500 w-8 h-8 text-white text-[13px] uppercase">{{ data.organizer.user.name_en.substring(0,2) }}</div>
                                </div>
                            </div>                                    
                        </div>
                        <!-- End -->

                         <!-- Mobile student controls -->
                         <div v-if="role === 'student'" class="flex lg:hidden">
                            <button v-if="moment(data.start).tz('Asia/Manila') <= moment(new Date()).tz('Asia/Manila')" type="button" class="w-full lg:w-[200px] h-[40px] bg-gray-300 rounded-lg control-label-bold relative">
                                Reservation closed
                            </button>
                            <ButtonOuterRed v-else-if="data.reserved" add-class="w-full lg:w-[200px] h-[40px] relative">
                                Cancel Reservation
                            </ButtonOuterRed>
                            <ButtonInnerBlue v-else add-class="w-full lg:w-[200px] h-[40px] relative">
                                <img v-if="!data.can_join" src="../../../assets/lock1.png" class="w-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
                                Reserve a seat
                            </ButtonInnerBlue>
                        </div>
                        <!-- End -->
                    </div>
                </div>
            </div>
        </div>
    </div>

    <ConfirmationAlertModal 
        :open="deleteModal"
        message="Are you sure you want to delete it?"
        @close="deleteModal = false"
        @confirm="deleteEvent"
    />
</template>

<script setup>
    import Avatar from '@/components/common/Avatar.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterRed from '@/components/common/ButtonOuterRed.vue'
    import ConfirmationAlertModal from '@/components/modals/ConfirmationAlertModal.vue'
    import EventDefaultThumbnail from '@/components/common/svg/EventDefaultThumbnail.vue'
    import Spinner from '@/components/Spinner.vue'
    import { onMounted, ref, computed, watch } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { useStore } from 'vuex'
    import { eventCategoryOptions, prefectureOptions } from '../../../helpers/dropdown'
    import moment from 'moment-timezone'


    const route = useRoute()
    const router = useRouter()

    const store = useStore()

    const role = computed(() => store.state.global.role)

    const categoryOptions = ref([])
    const cityOptions = ref([])
    const typeOptions = ref([])
    const isLinkOptions = ref([
        {
            value: 1,
            text: 'オンライン' // online
        },
        {
            value: 0,
            text: 'オフライン' // offline
        },
    ])
    const form = ref({
        search: null,
        category: null,
        location: null,
        type: null,
        event_date: null,
        is_link: null
    })
    const params = ref({
        search: null,
        category: null,
        location: null,
        type: null,
        event_date: null,
        is_link: null
    })
    const events = ref([])
    const showSpinner = ref(false)
    const deleteModal = ref(false)
    const selectedItem = ref(null)
    const publishSpinner = ref(false)

    const props = defineProps({
        homePage:{
            type: Boolean,
            default: false
        }
    })    

    function loadQueryParams(){
        let queryParams = {}

        if(params.value.reserved) params.value.reserved = null
        if(params.value.past) params.value.past = null
        if(params.value.bookmarked) params.value.bookmarked = null

        if(params.value.type){
            if(role.value === 'student'){
                switch(params.value.type){
                    case 1: 
                        queryParams.reserved = 1
                        break
                    case 2: 
                        queryParams.past = 0
                        break
                    case 3: 
                        queryParams.bookmarked = 1
                        break
                    case 4: 
                        queryParams.past = 1
                        break
                }
            }else{
                switch(params.value.type){
                    case 1: 
                        queryParams.past = 0
                        break
                    case 2: 
                        queryParams.past = 1
                        break
                }
            }
        }

        Object.keys(params.value).forEach((key) => {
            if(params.value[key])
                queryParams[key] = params.value[key]
        })

        if (Object.keys(params.value).indexOf('sort_dir') == -1) {            
            queryParams['sort_dir'] = 'desc'
        }        

        router.push({
            name: role.value + '_events',
            query: queryParams
        })
    }

    function typeChange(e){
        params.value.type = e
        loadQueryParams()
    }

    function categoryChange(e){
        params.value.category = e
        loadQueryParams()
    }

    function dateChange(e){
        params.value.event_date = e ? moment(e).format('YYYY-MM-DD') : null
        loadQueryParams()
    }

    function searchChange(e){
        params.value.search = e.target.value
        loadQueryParams()
    }
    
    function cityChange(e){
        params.value.location = e
        loadQueryParams()
    }

    function isLinkChange(e){
        params.value.is_link = e == 0 ? '0' : e;
        loadQueryParams()
    }

    async function checkBookmark(item){
        item.bookmarked =! item.bookmarked
        await axios.post('/v2/events/bookmark', {event_id: item.id, checked: item.bookmarked})
    }

    function goToDetails(data){
        router.push({name: role.value + '_event_details', params: { uuid: data.uuid}})
    }

    function openDeleteModal(item){
        selectedItem.value = item
        deleteModal.value = true
    }

    async function deleteEvent(item){
        await store.dispatch('toggleLoader')

        await axios.delete('/v2/events/'+ selectedItem.value.uuid + '/delete').then((response) => {
            store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'Successfully deleted event'
            })

            if( route.name === role.value + '_events')
                router.go()
            else{
                router.push({
                    name: role.value + '_events'
                })
            }
            deleteModal.value = false
        })

        await store.dispatch('toggleLoader')
    }

    async function publishEvent(item){
        const payload = {
            id: item.id,
            category_id: item.category,
            title: item.title,
            description: item.description,
            slots: item.slots,
            start: moment(item.start).format('YYYY-MM-DD HH:mm'),
            end: moment(item.start).format('YYYY-MM-DD HH:mm'),
            publish_date: item.publish_date,
            link: item.link,
            prefecture_id: item.prefecture_id,
            account_types: item.account_types.map(x => x.id),
            attendees: item.attendees.map(x => JSON.stringify({user_id:x.user_id, role_id: x.role_id})),
            is_published: 1
        }

        item.onProcessPublish = true
        await axios.post('/v2/events/' + item.uuid +'/update', payload)
        await loadData(route.query)
        item.onProcessPublish = false
    }

    async function getEvents(){
        let item_counter = 1

        showSpinner.value = true
        events.value = []
        await axios.get('/v2/events', {params: props.homePage ? { sort_dir: 'desc' } : route.query}).then(async (response) => {
            response.data.events.map((item) => {
                const currentMonth = moment(item.start).format('YYYY-MM-DD') === moment(new Date()).format('YYYY-MM-DD') ? 'Today'  : moment(item.start).format('MMM YYYY')
                const currentObj = {
                    id: item.id,
                    uuid: item.uuid,
                    category: item.category_id,
                    date: moment(item.start).format('YYYY-MM-DD'),
                    title: item.title,
                    description: item.description,
                    time: moment(item.start).tz('Asia/Manila').format('hh:mm A') + ' ~ ' + moment(item.end).tz('Asia/Manila').format('hh:mm A'),
                    location: item.location,
                    link: item.link,
                    attendees: item.attendees,
                    attendees_count: item.attendees.filter(x => x.role_id === 3).length,
                    available: item.slots - item.attendees.filter(x => x.role_id === 3).length,
                    organizer: item.organizer,
                    reserved: item.reserved,
                    bookmarked: item.bookmarked,
                    closed: item.is_closed,
                    published: item.is_published,
                    image: item.image,
                    start: item.start,
                    end: item.end,
                    slots: item.slots,
                    publish_date: item.publish_date,
                    prefecture_id: item.prefecture_id,
                    account_types: item.event_account_types,
                    onProcessPublish: false,
                    can_join: item.can_join
                }
                
                if(events.value.length === 0) {
                    events.value.push({
                        id: item_counter,
                        month: currentMonth,
                        data:[ currentObj ]
                    })
                    item_counter +=1

                }else{
                    const findGroup = events.value.find(x => x.month === currentMonth)

                    if(findGroup){
                        findGroup.data.push(currentObj)
                    }else{
                        events.value.push({
                            id: item_counter,
                            month: currentMonth,
                            data:[ currentObj ]
                        })
                        item_counter +=1
                    }
                }
            })          
        }).catch((error) => {
            showSpinner.value = false
        })

        const todayIndex = events.value.findIndex(x => x.month === 'Today')
        if(todayIndex != -1) {
            const todayValues = events.value.splice(todayIndex, 1)
            events.value.unshift(todayValues[0])
            events.value.map((event, index) => {
                event.id = index + 1
            })
        }

        if(props.homePage) {
            events.value = getLatestThreeEvents(events.value)
        }

        showSpinner.value = false
    }

    function getLatestThreeEvents(events) {
        let latest_events = [], event_length = 0, event_counter = 3

        events.map((event, index) => {
            if(event_counter > 0) {
                event_length = event.data.length

                if(event_length > event_counter) event_length = event_counter

                latest_events.push({
                    data: event.data.slice(0, event_length),
                    month: event.month,
                    id: index + 1
                })

                event_counter = event_counter - event_length

            } else return 
        })        

        return latest_events        
    }

    async function loadData(newRoute){
        let queryParams = {}

        Object.keys(newRoute).forEach((key) => {
            if(newRoute[key]){
                if(!isNaN(newRoute[key]))
                    queryParams[key] = parseInt(newRoute[key])
                else
                    queryParams[key] = newRoute[key]
            }else
                queryParams[key] = null
        })

        form.value = queryParams
        params.value = queryParams

        await getEvents()
    }

    onMounted(async() => {
        showSpinner.value = true

        if(role.value === 'student'){
            typeOptions.value = [
                {
                    value: 1,
                    text: '私のイベント' //'My Events'
                },
                {
                    value: 2,
                    text: '開催予定のイベント' // 'Upcoming Events'
                },
                {
                    value: 3,
                    text: 'お気に入り' // 'Starred Events'
                },
                {
                    value: 4,
                    text: 'Past Events'
                }
            ]
        }else{
            typeOptions.value = [
                {
                    value: 1,
                    text: 'Upcoming Events'
                },
                {
                    value: 2,
                    text: 'Past Events'
                }
            ]
        }
       
        categoryOptions.value = await eventCategoryOptions()
        cityOptions.value = await prefectureOptions()

        if ( Object.keys(route.query).length > 0 || props.homePage ) { 
            await loadData(route.query)
        } else {
            setFixedParams()
        }          

        showSpinner.value = false
    })

    function setFixedParams() {
        router.push({
            name: role.value + '_events',
            query: {
                    sort_dir: 'desc'
                }
        })        
    }    

    function getImageUrl(url) {
        return new URL(url, import.meta.url).href
    }

    watch(() => route.query, (newVal, oldVal) => {
        loadData(newVal)
    })
</script>