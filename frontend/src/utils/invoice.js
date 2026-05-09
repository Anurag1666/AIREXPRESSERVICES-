import { jsPDF } from 'jspdf'

export const downloadInvoice = (shipment) => {
  const doc = new jsPDF()
  doc.setFontSize(18)
  doc.text('AIREXPRESSERVICES Shipment Invoice', 16, 18)
  doc.setFontSize(11)
  doc.text(`Shipment ID: ${shipment.shipmentId}`, 16, 34)
  doc.text(`Status: ${shipment.status}`, 16, 42)
  doc.text(`Sender: ${shipment.sender?.name}, ${shipment.sender?.city}`, 16, 54)
  doc.text(`Receiver: ${shipment.receiver?.name}, ${shipment.receiver?.city}`, 16, 62)
  doc.text(`Package: ${shipment.packageType} | ${shipment.deliverySpeed}`, 16, 74)
  doc.text(`Weight: ${shipment.weight} kg | Distance: ${shipment.distance} km`, 16, 82)
  doc.setFontSize(14)
  doc.text(`Total: INR ${shipment.price}`, 16, 98)
  doc.save(`${shipment.shipmentId}-invoice.pdf`)
}
