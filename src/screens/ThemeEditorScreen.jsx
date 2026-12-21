import { LinearGradient } from "expo-linear-gradient";
import { Dimensions, Modal, Image, StyleSheet, Text, TouchableOpacity, View, TextInput, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../context/ThemeContext.js";
import { globalColor } from "../globalStyles.js";
import { FontAwesome6 } from "@expo/vector-icons";
import { useState } from "react";
import Heading from "../components/ui/Heading.jsx";
import * as ImagePicker from 'expo-image-picker';
import {File, Directory, Paths } from 'expo-file-system'
import ColorPicker, {Panel1, HueSlider, Preview} from "reanimated-color-picker";


export default function HomeNavigator() {
    
    const { theme, updateDraftTheme, draftTheme, saveTheme } = useTheme();
    const navigation = useNavigation();


    const [isEdit, setIsEdit] = useState(false);
    const [message, setMessage] = useState(theme.motivation_message)
    const [showPalette, setShowPalette] = useState(false);
    const [activeColorKeys, setActiveColorKeys] = useState([]); // which setting will be edit   
    const [selectedColor, setSelectedColor] = useState('#000000');

    const colorOptions = [
        {key:'greeting_color', label:'Greeting'},
        {key:'fav_category_color', label:'Daily Tasks'},
        {key:'daily_tasks_color', label:'Favorite Categories'},
    ]

    const SCREEN_WIDTH = Dimensions.get('window').width;
    const backgroundImage = theme.background_image ? { uri: theme.background_image} : require('../../assets/HJZTBMVW8AEeDLM.jpg');
    const imageSource = Image.resolveAssetSource(backgroundImage);
    const IMAGE_HEIGHT = SCREEN_WIDTH * (imageSource.height / imageSource.width);
    const FADE_HEIGHT = 160; // fade starts 160 units before image ends

    console.log('draftTheme - ', theme)

    const pickImage = async ()=> {
        try{
            // request permision
            const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

            if(!permission.granted) {
                alert('Gallery permission is required.')
                return;
            }

            // Open photo library
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsEditing: false, // behaviour can vary on various OS
                // aspect: [16,9], // we may use 1:1 or 9:16 so it will be not able for now
                quality: 0.8, // 1 is highest - 0 is lowest
            });

            if (result.canceled) return;

            // Get selected image
            const imageUri = result.assets[0].uri;

            // Create app directory
            const imageDirectory = new Directory(
                Paths.document,
                'theme-images'
            );

            imageDirectory.create({ idempotent: true }); // idempotent - ако не съществува създай

            // COpy image to permanent storage
            const extension = imageUri.split('.').pop().split('?')[0] || 'jpg';
            const destination = new File(
                imageDirectory,
                `background-${Date.now()}.${extension}`
            );

            const source = new File(imageUri);

            await source.copy(destination);

            // Update draft theme
            updateDraftTheme('background_image', destination.uri);
            console.log('File exists:', destination.exists);
console.log('File URI:', destination.uri);
        } catch (error) {
            console.error('Image picker error:', error);
        }
    }

    function openColorPalette(colorKey) {
        setActiveColorKeys([colorKey])
        setSelectedColor(theme[colorKey])
        setShowPalette(true)
    }

    function handleSelectType(key){
        setActiveColorKeys(prev => 
            prev.includes(key) 
                ? prev.filter(item => item !== key)
                : [...prev, key]
        );
    }

    function handleSelectAll(){
        setActiveColorKeys(prev =>
            prev.length === colorOptions.length
                ? []
                : colorOptions.map(option => option.key)
        )
    }

    function handleApplyColor(){
        activeColorKeys.forEach(key => {
            updateDraftTheme(key, selectedColor);
        })
        setShowPalette(false);
    }
    
    function handleDismissColor(){
        setShowPalette(false)
    }

    function handleMessageDraft(){
        updateDraftTheme('motivation_message', message)
        setIsEdit(false)
    }

    function handleEditMessege() {
        setIsEdit(true)
    }
    function handleSaveTheme() {
        saveTheme()
        navigation.navigate('HomeNavigator')
    }

    return (
        <SafeAreaView 
            style={{flex: 1, backgroundColor: '#ffffff'}}
            edges={['left', 'right']}
        >
            <View style={styles.container}>
                <Image
                    source={backgroundImage}
                    style={[styles.backgroundImage,{width: SCREEN_WIDTH,height: IMAGE_HEIGHT,}]}
                    resizeMode="contain"
                />

                <LinearGradient
                    colors={['rgba(245, 245, 245, 0)',"#ffffff"]}
                    style={[styles.fade, {top: IMAGE_HEIGHT - FADE_HEIGHT,height: FADE_HEIGHT}]}// fade само on bottom of the image
                />

                <Pressable style={styles.imageButton} onPress={pickImage}>
                    <Text style={{fontWeight: '700'}}>Change Image</Text>
                    <FontAwesome6 name="edit" size={22} color='' />
                </Pressable>

                <View style={styles.greeting}>
                    <TouchableOpacity onPress={() => openColorPalette('greeting_color')} style={styles.editLine}>
                        <Text style={{fontSize: 25, color: draftTheme.greeting_color}}>
                            Edit Greeting color
                        </Text>                            
                        <FontAwesome6 name="edit" size={22} color='' />
                    </TouchableOpacity>                     

                    {isEdit ? (
                        <View style={{flexDirection: 'row', gap: 6}}>
                        <View style={{flexDirection: 'column', gap: 6, alignItems: 'flex-end'}}>
                            <TextInput
                                style={styles.textField}
                                value = {message}
                                onChangeText={setMessage}
                                maxLength={60}
                                returnKeyType="done"
                                onSubmitEditing={handleMessageDraft}
                            />
                            <Text>
                                {message.length}/60
                            </Text>
                        </View>
                            <Pressable style={styles.saveMessage} onPress={handleMessageDraft}>
                                <Text style={styles.saveMessage}>Apply</Text>
                            </Pressable>
                        </View>
                    ):(
                        <View>
                        <TouchableOpacity onPress={handleEditMessege} style={styles.editLine}>
                            <Text style={{fontSize: 15, fontWeight: '700'}}>
                                Edit message
                            </Text>                             
                        <FontAwesome6 name="edit" size={22} color='' />
                        </TouchableOpacity>
                         <Text style={{fontStyle: 'italic'}}>
                            '{draftTheme.motivation_message}'
                        </Text>                        
                        </View>
                    )}

                </View>
                <View style={styles.taskContainer}>
                    <View style={styles.favoriteCategories}>
                        <View style={styles.homeTaskHeader}>
                            <Heading style={{color : draftTheme.fav_category_color}}>Edit Favorite Categories Color</Heading>
                            <TouchableOpacity onPress={() => openColorPalette('fav_category_color')}>
                                <Heading>Edit</Heading>                             
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.dayliTasks}>
                        <View style={styles.homeTaskHeader}>
                            <Heading style={{color : draftTheme.daily_tasks_color}}>Edit Daily Tasks Color</Heading>
                            <TouchableOpacity onPress={() => openColorPalette('daily_tasks_color')}>
                                <Heading>Edit</Heading>                             
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View>
                        <TouchableOpacity style={styles.createButton} onPress={handleSaveTheme}>
                            <Text style={{fontSize: 22}}>
                                Save Theme
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <Modal
                    visible={showPalette}
                    transparent
                    animationType="fade"
                    onRequestClose={handleDismissColor}
                >
                    <View style={styles.modalContainer}>
                        <View style={styles.palette}>
                            <ColorPicker 
                                key={activeColorKeys} // key ensure the picker resets when we switch between color settings
                                value={selectedColor}
                                onCompleteJS={({ hex }) => setSelectedColor(hex)} // the picker returns HEX value of color
                                style={{ width: '100%', gap: 20}}
                                onChangeJS={({ hex }) => setSelectedColor(hex)}
                            >
                                <Preview />
                                <Panel1 style={{ height: 200}} />
                                <HueSlider />
                            </ColorPicker>

                            <Pressable onPress={handleSelectAll}>
                                <Text style={[
                                    styles.modalButtons,
                                    activeColorKeys.length === colorOptions.length && {backgroundColor: '#c0bfbf'}
                                ]}>                      

                                    {activeColorKeys.length === colorOptions.length
                                        ? 'Deselect All'
                                        : 'Select All'}
                                </Text>
                            </Pressable>

                            {colorOptions.map(option => (
                                <Pressable
                                    key={option.key}
                                    onPress={() => handleSelectType(option.key)}
                                >
                                    <Text>
                                        {activeColorKeys.includes(option.key) 
                                        ?(<View style={styles.selectOptions}><Text style={{color: 'green', fontSize: 20}}>☑</Text><Text style={{color: selectedColor, fontSize: 20}}>{option.label}</Text></View>)
                                        :(<View style={styles.selectOptions}><Text style={{color: 'red', fontSize: 20}}>☐</Text><Text style={{color: theme[option.key], fontSize: 20}}>{option.label}</Text></View>)} 
                                    </Text>
                                </Pressable>
                            ))}

                            <View style={{flexDirection: 'row', margin: 0, alignItems: 'center', gap: 6, justifyContent: 'flex-end'}}>
                                <TouchableOpacity onPress={handleApplyColor}>
                                    <Text style={[styles.modalButtons,{backgroundColor: globalColor.orange, fontSize: 18}]}>Apply</Text>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={handleDismissColor}>
                                    <Text style={[styles.modalButtons,{backgroundColor: '#c0bfbf'}]}>Dismiss</Text>
                                </TouchableOpacity>
                            </View>

                        </View>
                    </View>
                </Modal>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    backgroundImage: {
        position: 'absolute',
        top: 0,
        left: 0,
    },
    
    fade: {
        position: 'absolute',
        left: 0,
        right: 0,
    },

    editLine: {
        flexDirection: 'row',
        gap: 18,
    },

    imageButton:{
        position: "absolute",
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start', // prevent horizontal strech
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        borderRadius: 26,
        paddingHorizontal: 15,
        paddingVertical: 8,
        margin: 15,
        left: 200,
        gap: 18,
    },

    greeting: {
        alignSelf: 'flex-start', // prevent horizontal strech
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        borderRadius: 26,
        paddingHorizontal: 15,
        paddingVertical: 8,
        margin: 15,
        top: 150,
        gap: 18,
    },

    taskContainer: {
        position: 'absolute',
        bottom: 0,
        backgroundColor: '#fff  ',
        width: '100%',
        height: '60%',
        borderTopRightRadius: 30,
        borderTopLeftRadius: 30,
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 20,
    },

    favoriteCategories: {
        backgroundColor: '#fff',
        width: '100%',
        height: '30%',
    },

    dayliTasks: {
        flex: 1,
        backgroundColor: '#fff',
        width: '100%',
        justifyContent: 'space-between',
    },

    homeTaskHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingBottom: 8,
        marginHorizontal:18,
        fontWeight: 800,
        backgroundColor: '#fff'

    },
    
    createButton: {
        backgroundColor: globalColor.orange,
        borderRadius: 26,
        padding: 8,
        marginBottom: 18,
        paddingHorizontal: 14,
        textAlign: 'center',
        alignSelf: 'center',
    },

    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    palette: {
        width: '85%',
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 20,
        gap: 20,
    },
    modalButtons: {
        alignSelf: 'flex-start',

        borderWidth: 1,
        borderColor: '#ffffff',
        borderRadius: 9,
        fontSize: 16,
        backgroundColor: '#3a76f8',
        color: 'white',
        paddingHorizontal:9,
        paddingVertical: 6,
        elevation: 6,
        
    },
    selectOptions: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center',
    },    

    textField: {
        borderWidth: 1,
        borderColor: 'black',
        padding: 3,
    },

    saveMessage:{
        height: 26,
        paddingHorizontal: 3,
        paddingVertical: 1,
        borderRadius: 8,
        backgroundColor: globalColor.orange
    }
})