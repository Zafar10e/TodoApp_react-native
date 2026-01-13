import { createHomeStyles } from "@/assets/styles/home.styles"
import { api } from "@/convex/_generated/api"
import useTheme from "@/hooks/useTheme"
import { Ionicons } from "@expo/vector-icons"
import { useMutation } from "convex/react"
import { LinearGradient } from "expo-linear-gradient"
import { useState } from "react"
import { Alert, TextInput, TouchableOpacity, View } from "react-native"


const TodoInput = () => {

 const { colors } = useTheme()
 const homeStyles = createHomeStyles(colors)

 const [newTodo, setNewTodo] = useState('')
 const addTodo = useMutation(api.todos.addTodo)

 const handleAddTodo = async () => {
  if (newTodo.trim()) {
   try {
    await addTodo({ text: newTodo.trim() })
    setNewTodo('')
   } catch (error) {
    console.log('Err adding a todo', error)
    Alert.alert('Err', 'Failed to add todo')
   }
  }
 }


 return (
  <View style={[homeStyles.inputSection, { borderColor: colors.text }]}>
   <View style={homeStyles.inputWrapper}>
    <TextInput
     value={newTodo}
     onChangeText={setNewTodo}
     style={homeStyles.input}
     placeholder="What to do..!"
     // onSubmitEditing={handleAddTodo}
     placeholderTextColor={colors.textMuted}
    />
    <TouchableOpacity
     onPress={handleAddTodo}
     activeOpacity={0.5}
     disabled={!newTodo.trim()}
    >
     <LinearGradient
      colors={newTodo.trim() ? colors.gradients.primary : colors.gradients.muted}
      style={[homeStyles.addButton, !newTodo.trim() && homeStyles.addButtonDisabled]}
     >
      <Ionicons name="add" size={28} color='#fff' />
     </LinearGradient>
    </TouchableOpacity>
   </View>
  </View>
 )
}

export default TodoInput