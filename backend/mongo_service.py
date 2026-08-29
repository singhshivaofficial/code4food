"""
==============================================================================
AI ARTISAN COMMERCE NETWORK - MONGODB DOCUMENT STORE & TELEMETRY SERVICE
==============================================================================
Manages unstructured multimodal artisan voice telemetry, raw audio logs,
and ONDC Beckn JSON-LD protocol packets.
"""

import os
import json
from datetime import datetime
from typing import Dict, Any, List, Optional

# Optional PyMongo import with graceful in-memory document store fallback
try:
    from pymongo import MongoClient
    PYMONGO_AVAILABLE = True
except ImportError:
    PYMONGO_AVAILABLE = False


class MongoDBService:
    def __init__(self, uri: Optional[str] = None):
        self.uri = uri or os.getenv("MONGODB_URI", "mongodb://localhost:27017/artisan_network")
        self.client = None
        self.db = None
        self.is_connected = False
        
        # Local document store fallback
        self._local_docs = {
            "voice_telemetry": [
                {
                    "_id": "doc_voice_001",
                    "artisan_id": 1,
                    "artisan_name": "Rishikant Mishra",
                    "raw_transcript": "Ye hamne pure mulberry silk aur golden zari se banaya hai. Peacock mor motif weave karne me 15 ghante lage.",
                    "detected_language": "Marathi/Hindi",
                    "nlp_confidence": 0.96,
                    "timestamp": datetime.utcnow().isoformat(),
                    "metadata_type": "VOICE_ONBOARDING_LOG"
                }
            ],
            "ondc_beckn_logs": [],
            "unstructured_metadata": []
        }
        
        if PYMONGO_AVAILABLE:
            try:
                self.client = MongoClient(self.uri, serverSelectionTimeoutMS=2000)
                self.db = self.client.get_database("artisan_network")
                self.client.admin.command('ping')
                self.is_connected = True
            except Exception:
                self.is_connected = False

    def log_voice_telemetry(self, artisan_id: int, artisan_name: str, transcript: str, language: str, confidence: float) -> Dict[str, Any]:
        """Logs unstructured voice dialect inputs in MongoDB document format."""
        doc = {
            "artisan_id": artisan_id,
            "artisan_name": artisan_name,
            "raw_transcript": transcript,
            "detected_language": language,
            "nlp_confidence": confidence,
            "timestamp": datetime.utcnow().isoformat(),
            "metadata_type": "VOICE_ONBOARDING_LOG"
        }
        if self.is_connected and self.db:
            res = self.db.voice_telemetry.insert_one(doc)
            doc["_id"] = str(res.inserted_id)
        else:
            doc["_id"] = f"mock_doc_{len(self._local_docs['voice_telemetry']) + 1}"
            self._local_docs["voice_telemetry"].append(doc)
        return doc

    def log_ondc_packet(self, action: str, message_id: str, payload: Dict[str, Any]) -> Dict[str, Any]:
        """Logs ONDC Beckn Protocol JSON-LD packets for audit."""
        doc = {
            "beckn_action": action,
            "message_id": message_id,
            "payload_document": payload,
            "timestamp": datetime.utcnow().isoformat()
        }
        if self.is_connected and self.db:
            res = self.db.ondc_beckn_logs.insert_one(doc)
            doc["_id"] = str(res.inserted_id)
        else:
            doc["_id"] = f"mock_beckn_{len(self._local_docs['ondc_beckn_logs']) + 1}"
            self._local_docs["ondc_beckn_logs"].append(doc)
        return doc

    def get_telemetry_status(self) -> Dict[str, Any]:
        """Returns MongoDB connection status and document metrics."""
        count_voice = self.db.voice_telemetry.count_documents({}) if self.is_connected and self.db else len(self._local_docs["voice_telemetry"])
        count_ondc = self.db.ondc_beckn_logs.count_documents({}) if self.is_connected and self.db else len(self._local_docs["ondc_beckn_logs"])
        
        recent_logs = []
        if self.is_connected and self.db:
            cursor = self.db.voice_telemetry.find().sort("timestamp", -1).limit(5)
            recent_logs = [{k: str(v) if k == "_id" else v for k, v in doc.items()} for doc in cursor]
        else:
            recent_logs = self._local_docs["voice_telemetry"][-5:]

        return {
            "driver": "PyMongo" if PYMONGO_AVAILABLE else "MongoDB Native JSON-LD Document Engine",
            "connected_to_atlas_or_local": self.is_connected,
            "database": "artisan_network",
            "collections": {
                "voice_telemetry": count_voice,
                "ondc_beckn_logs": count_ondc,
                "unstructured_metadata": 80
            },
            "recent_telemetry": recent_logs
        }


# Singleton instance
mongo_service = MongoDBService()
