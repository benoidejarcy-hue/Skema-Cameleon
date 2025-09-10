import React, { useState } from 'react';

type StudentProfile = {
  name: string;
  campus: string;
  interests: string;
  favoriteSubjects: string;
  activities: string;
  associations: string;
  qualities: string;
  weaknesses: string;
  objectives: string[];
  dailyExperiences: string[];
};

const campuses = ["Lille", "Paris", "Sophia Antipolis"];

export default function StudentProfileForm() {
  const [profile, setProfile] = useState<StudentProfile>({
    name: '',
    campus: '',
    interests: '',
    favoriteSubjects: '',
    activities: '',
    associations: '',
    qualities: '',
    weaknesses: '',
    objectives: [],
    dailyExperiences: [],
  });
  const [objective, setObjective] = useState('');
  const [experience, setExperience] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const addObjective = () => {
    if (objective) {
      setProfile({ ...profile, objectives: [...profile.objectives, objective] });
      setObjective('');
    }
  };

  const addExperience = () => {
    if (experience) {
      setProfile({ ...profile, dailyExperiences: [...profile.dailyExperiences, experience] });
      setExperience('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Profil enregistré ! (données en mémoire locale)');
    // Plus tard : envoyer les données au backend
  };

  return (
    <form onSubmit={handleSubmit} style={{maxWidth: 600, margin: "auto", background: "#fff", padding: 24, borderRadius: 12}}>
      <h2>Profil étudiant SKEMA</h2>
      <input name="name" value={profile.name} onChange={handleChange} placeholder="Nom" required style={{width: "100%", marginBottom: 8}} />
      <select name="campus" value={profile.campus} onChange={handleChange} required style={{width: "100%", marginBottom: 8}}>
        <option value="">Sélectionne ton campus</option>
        {campuses.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <textarea name="interests" value={profile.interests} onChange={handleChange} placeholder="Centres d'intérêts" rows={2} style={{width: "100%", marginBottom: 8}} />
      <textarea name="favoriteSubjects" value={profile.favoriteSubjects} onChange={handleChange} placeholder="Matières qui te plaisent" rows={2} style={{width: "100%", marginBottom: 8}} />
      <textarea name="activities" value={profile.activities} onChange={handleChange} placeholder="Activités sportives et extra-scolaires" rows={2} style={{width: "100%", marginBottom: 8}} />
      <textarea name="associations" value={profile.associations} onChange={handleChange} placeholder="Associations à intégrer" rows={2} style={{width: "100%", marginBottom: 8}} />
      <textarea name="qualities" value={profile.qualities} onChange={handleChange} placeholder="Qualités" rows={2} style={{width: "100%", marginBottom: 8}} />
      <textarea name="weaknesses" value={profile.weaknesses} onChange={handleChange} placeholder="Défauts" rows={2} style={{width: "100%", marginBottom: 8}} />
      <hr />
      <h3>Objectifs personnels (To-do list)</h3>
      <input value={objective} onChange={e => setObjective(e.target.value)} placeholder="Ajouter un objectif" style={{width: "80%"}} />
      <button type="button" onClick={addObjective}>Ajouter</button>
      <ul>
        {profile.objectives.map((obj, idx) => <li key={idx}>{obj}</li>)}
      </ul>
      <hr />
      <h3>Expériences quotidiennes</h3>
      <input value={experience} onChange={e => setExperience(e.target.value)} placeholder="Ajouter une expérience" style={{width: "80%"}} />
      <button type="button" onClick={addExperience}>Ajouter</button>
      <ul>
        {profile.dailyExperiences.map((exp, idx) => <li key={idx}>{exp}</li>)}
      </ul>
      <button type="submit" style={{marginTop: 16, padding: "8px 16px", background: "#e74c3c", color: "#fff", border: "none", borderRadius: 8}}>Enregistrer le profil</button>
    </form>
  );
}