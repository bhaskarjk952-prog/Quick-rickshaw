import React, { useMemo, useState } from "react";
import {
  SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, Alert, StatusBar
} from "react-native";

const GREEN = "#173D2D";
const YELLOW = "#F6C945";
const areas = ["Tangla", "Kalaigaon", "Udalguri"];

export default function App() {
  const [role, setRole] = useState("Passenger");
  const [pickup, setPickup] = useState("Tangla");
  const [destination, setDestination] = useState("");
  const [vehicle, setVehicle] = useState("Auto Rickshaw");
  const [payment, setPayment] = useState("Cash");
  const [fare, setFare] = useState("100");
  const [booking, setBooking] = useState(null);
  const [online, setOnline] = useState(false);

  const amount = Math.max(0, Number(fare) || 0);
  const commission = useMemo(() => Math.round(amount * 0.10 * 100) / 100, [amount]);
  const driverGets = amount - commission;

  const pill = (label, selected, onPress) => (
    <TouchableOpacity onPress={onPress} style={[styles.pill, selected && styles.pillActive]}>
      <Text style={[styles.pillText, selected && styles.pillTextActive]}>{label}</Text>
    </TouchableOpacity>
  );

  const bookRide = () => {
    if (!pickup.trim() || !destination.trim()) {
      Alert.alert("Missing details", "Please enter pickup and destination.");
      return;
    }
    setBooking({ pickup, destination, vehicle, payment, fare: amount });
    Alert.alert("Demo booking created", "This prototype does not yet contact live drivers or process payments.");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={GREEN} />
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>QUICK RICKSHAW</Text>
          <Text style={styles.tagline}>Your Ride, Just a Tap Away!</Text>
        </View>
        <Text style={styles.logo}>🛺</Text>
      </View>

      <View style={styles.roleRow}>
        {pill("Passenger", role === "Passenger", () => setRole("Passenger"))}
        {pill("Driver", role === "Driver", () => setRole("Driver"))}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {role === "Passenger" ? (
          <>
            <Text style={styles.title}>Book a local ride</Text>
            <Text style={styles.label}>Pickup location</Text>
            <TextInput value={pickup} onChangeText={setPickup} placeholder="Enter pickup" style={styles.input} />
            <Text style={styles.label}>Destination</Text>
            <TextInput value={destination} onChangeText={setDestination} placeholder="Where are you going?" style={styles.input} />

            <Text style={styles.label}>Service areas</Text>
            <View style={styles.wrap}>
              {areas.map(a => pill(a, pickup.toLowerCase().includes(a.toLowerCase()), () => setPickup(a)))}
            </View>

            <Text style={styles.label}>Choose vehicle</Text>
            <View style={styles.wrap}>
              {pill("Auto Rickshaw", vehicle === "Auto Rickshaw", () => setVehicle("Auto Rickshaw"))}
              {pill("E-Rickshaw", vehicle === "E-Rickshaw", () => setVehicle("E-Rickshaw"))}
            </View>

            <Text style={styles.label}>Payment method</Text>
            <View style={styles.wrap}>
              {pill("Cash", payment === "Cash", () => setPayment("Cash"))}
              {pill("Online", payment === "Online", () => setPayment("Online"))}
            </View>

            <TouchableOpacity style={styles.primary} onPress={bookRide}>
              <Text style={styles.primaryText}>Find a Rickshaw</Text>
            </TouchableOpacity>

            {booking && (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>Latest demo booking</Text>
                <Text>{booking.pickup} → {booking.destination}</Text>
                <Text>{booking.vehicle} · {booking.payment}</Text>
                <Text style={styles.muted}>Status: Waiting for backend/live driver matching</Text>
              </View>
            )}
          </>
        ) : (
          <>
            <Text style={styles.title}>Driver dashboard</Text>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Driver availability</Text>
              <Text style={styles.muted}>Switch online to indicate that you are available (demo only).</Text>
              <TouchableOpacity style={[styles.primary, online && styles.online]} onPress={() => setOnline(!online)}>
                <Text style={styles.primaryText}>{online ? "You are ONLINE" : "Go ONLINE"}</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.label}>Sample ride fare (₹)</Text>
            <TextInput value={fare} onChangeText={setFare} keyboardType="numeric" style={styles.input} />
            <View style={styles.card}>
              <Text style={styles.cardTitle}>10% commission breakdown</Text>
              <View style={styles.line}><Text>Passenger fare</Text><Text>₹{amount.toFixed(2)}</Text></View>
              <View style={styles.line}><Text>Quick Rickshaw (10%)</Text><Text>₹{commission.toFixed(2)}</Text></View>
              <View style={styles.line}><Text>Driver receives</Text><Text style={styles.strong}>₹{driverGets.toFixed(2)}</Text></View>
            </View>
            <Text style={styles.muted}>Driver registration, identity verification and real ride requests will be added with the backend.</Text>
          </>
        )}
        <View style={styles.footer}>
          <Text style={styles.footerText}>TANGLA · KALAIGAON · UDALGURI</Text>
          <Text style={styles.muted}>Prototype v1.0 · Demo mode</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F5F7F4" },
  header: { backgroundColor: GREEN, padding: 20, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  brand: { color: "white", fontSize: 23, fontWeight: "900", letterSpacing: 1 },
  tagline: { color: "#DCE9DF", marginTop: 4, fontSize: 12 },
  logo: { fontSize: 38 },
  roleRow: { flexDirection: "row", padding: 12, backgroundColor: "white", gap: 8 },
  content: { padding: 18, paddingBottom: 36 },
  title: { fontSize: 23, fontWeight: "800", color: GREEN, marginBottom: 18 },
  label: { fontWeight: "700", color: "#26352C", marginBottom: 7, marginTop: 13 },
  input: { backgroundColor: "white", borderWidth: 1, borderColor: "#D9E1DA", borderRadius: 12, padding: 13, fontSize: 16 },
  wrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  pill: { borderWidth: 1, borderColor: "#CCD8CE", borderRadius: 22, paddingVertical: 10, paddingHorizontal: 14, backgroundColor: "white" },
  pillActive: { backgroundColor: GREEN, borderColor: GREEN },
  pillText: { color: GREEN, fontWeight: "600" },
  pillTextActive: { color: "white" },
  primary: { backgroundColor: YELLOW, borderRadius: 13, padding: 16, alignItems: "center", marginTop: 22 },
  online: { backgroundColor: "#25834D" },
  primaryText: { color: "#17251C", fontWeight: "900", fontSize: 16 },
  card: { backgroundColor: "white", padding: 16, borderRadius: 14, marginTop: 18, borderWidth: 1, borderColor: "#E1E8E2", gap: 8 },
  cardTitle: { fontSize: 17, fontWeight: "800", color: GREEN, marginBottom: 4 },
  muted: { color: "#6C786F", fontSize: 12, marginTop: 5 },
  line: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 5 },
  strong: { fontWeight: "900", color: GREEN },
  footer: { alignItems: "center", marginTop: 30, gap: 5 },
  footerText: { color: GREEN, fontWeight: "800", letterSpacing: 1, fontSize: 11 }
});
