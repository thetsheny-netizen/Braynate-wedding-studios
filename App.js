import React, { useState } from "react";
import { SafeAreaView, ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet, StatusBar } from "react-native";

const plum = "#765064";
const cream = "#FAF7F3";

export default function App() {
  const [names, setNames] = useState("");
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");
  const [preview, setPreview] = useState("");

  const makePreview = () => {
    if (!names.trim() || !date.trim()) {
      setPreview("Ajoutez au minimum les prénoms et la date du mariage.");
      return;
    }
    setPreview(`${names} vous invitent à célébrer leur union le ${date}${place ? " à " + place : ""}.`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={cream} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View style={styles.logo}><Text style={styles.logoText}>W</Text></View>
          <Text style={styles.brand}>BRAYNATE WEDDING STUDIO</Text>
          <Text style={styles.tag}>VOTRE MARIAGE, VOTRE HISTOIRE</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>LE DÉBUT DE VOTRE PLUS BELLE HISTOIRE</Text>
          <Text style={styles.title}>Un jour unique.{"\n"}<Text style={styles.italic}>Une histoire à partager.</Text></Text>
          <Text style={styles.body}>Imaginez, personnalisez et partagez votre mariage avec ceux qui comptent.</Text>
          <View style={styles.pills}><Text style={styles.pill}>Élégant</Text><Text style={styles.pill}>Simple</Text><Text style={styles.pill}>Inoubliable</Text></View>
        </View>

        <Text style={styles.sectionTitle}>Tout au même endroit</Text>
        <Text style={styles.sectionSub}>Préparez votre célébration en toute sérénité.</Text>
        {[
          ["✉", "Faire-part numériques", "Créez une invitation raffinée et partagez-la."],
          ["♡", "Liste des invités", "Ajoutez vos invités et organisez vos listes."],
          ["✓", "Confirmations RSVP", "Suivez les réponses et présences confirmées."],
          ["⌂", "Plan de table", "Répartissez vos invités pour la réception."],
          ["▧", "Page de mariage", "Publiez le programme, les lieux et horaires."],
          ["◎", "Galerie souvenirs", "Rassemblez les photos de votre célébration."]
        ].map(([icon, title, desc]) => (
          <View style={styles.feature} key={title}>
            <Text style={styles.featureIcon}>{icon}</Text>
            <View style={{flex:1}}><Text style={styles.featureTitle}>{title}</Text><Text style={styles.featureDesc}>{desc}</Text></View>
          </View>
        ))}

        <View style={styles.formCard}>
          <Text style={styles.eyebrow}>VOTRE HISTOIRE, VOTRE DESIGN</Text>
          <Text style={styles.formTitle}>Créer une invitation</Text>
          <TextInput style={styles.input} placeholder="Vos prénoms (ex. Sarah & Nathan)" placeholderTextColor="#9A8B92" value={names} onChangeText={setNames} />
          <TextInput style={styles.input} placeholder="Date du mariage (ex. 20 juin 2027)" placeholderTextColor="#9A8B92" value={date} onChangeText={setDate} />
          <TextInput style={styles.input} placeholder="Lieu de la cérémonie" placeholderTextColor="#9A8B92" value={place} onChangeText={setPlace} />
          <TouchableOpacity style={styles.button} onPress={makePreview}><Text style={styles.buttonText}>Prévisualiser mon invitation</Text></TouchableOpacity>
          {!!preview && <Text style={styles.preview}>{preview}</Text>}
        </View>
        <Text style={styles.footer}>BRAYNATE WEDDING STUDIO · Chaque détail raconte votre histoire.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:cream},
  container:{padding:22,paddingBottom:45},
  header:{alignItems:"center",paddingTop:12,paddingBottom:32},
  logo:{width:48,height:48,borderRadius:24,borderWidth:1,borderColor:plum,alignItems:"center",justifyContent:"center"},
  logoText:{fontSize:27,color:plum,fontFamily:"serif"},
  brand:{fontSize:18,fontWeight:"700",letterSpacing:5,color:"#30262D",marginTop:9},
  tag:{fontSize:8,letterSpacing:2,color:plum,marginTop:7},
  hero:{backgroundColor:"#F0E5E5",padding:25,borderRadius:5,marginBottom:38},
  eyebrow:{fontSize:9,letterSpacing:2,color:plum,fontWeight:"700"},
  title:{fontSize:34,lineHeight:42,color:"#30262D",fontFamily:"serif",marginTop:18},
  italic:{color:plum,fontStyle:"italic"},
  body:{fontSize:13,lineHeight:21,color:"#786E73",marginTop:15},
  pills:{flexDirection:"row",gap:8,marginTop:20},
  pill:{fontSize:10,color:plum,borderWidth:1,borderColor:"#D7C2CB",paddingVertical:7,paddingHorizontal:10,borderRadius:20},
  sectionTitle:{fontSize:27,color:"#30262D",fontFamily:"serif",textAlign:"center"},
  sectionSub:{fontSize:12,color:"#786E73",textAlign:"center",marginTop:8,marginBottom:20},
  feature:{backgroundColor:"#FFFDFA",padding:17,marginBottom:9,flexDirection:"row",alignItems:"center",gap:14,borderWidth:1,borderColor:"#EEE5E5"},
  featureIcon:{fontSize:25,color:plum,width:30,textAlign:"center"},
  featureTitle:{fontSize:14,fontWeight:"700",color:"#30262D"},
  featureDesc:{fontSize:11,color:"#786E73",marginTop:4,lineHeight:17},
  formCard:{backgroundColor:"#FFFDFA",padding:22,marginTop:28,borderWidth:1,borderColor:"#EADFE1"},
  formTitle:{fontSize:28,fontFamily:"serif",color:plum,marginTop:12,marginBottom:14},
  input:{borderWidth:1,borderColor:"#E7DCDF",padding:13,marginTop:10,fontSize:12,color:"#30262D",backgroundColor:"#FFFDFA"},
  button:{backgroundColor:plum,padding:15,alignItems:"center",borderRadius:25,marginTop:16},
  buttonText:{color:"white",fontSize:12,fontWeight:"700"},
  preview:{fontSize:12,lineHeight:19,color:plum,marginTop:15},
  footer:{textAlign:"center",fontSize:10,color:"#887B81",marginTop:32}
});